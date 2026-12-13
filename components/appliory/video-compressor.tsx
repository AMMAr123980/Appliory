"use client";
import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  Download,
  RotateCcw,
  ShieldCheck,
  TriangleAlert,
  Film,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { download } from "@/lib/reports";

interface FFmpegInstance {
  loaded: boolean;
  load(opts: { coreURL: string; wasmURL: string }): Promise<boolean>;
  on(event: "log", cb: (e: { message: string }) => void): void;
  on(event: "progress", cb: (e: { progress: number }) => void): void;
  writeFile(path: string, data: Uint8Array): Promise<boolean>;
  exec(args: string[]): Promise<number>;
  readFile(path: string): Promise<Uint8Array | string>;
  deleteFile(path: string): Promise<boolean>;
  terminate(): void;
}

declare global {
  interface Window {
    FFmpegWASM?: {
      FFmpeg: new () => FFmpegInstance;
    };
  }
}

async function toBlobURL(url: string, mimeType: string): Promise<string> {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Failed to fetch ${url} (${resp.status})`);
  const buf = await resp.arrayBuffer();
  return URL.createObjectURL(new Blob([buf], { type: mimeType }));
}

function loadFFmpegScript(): Promise<void> {
  if (typeof window !== "undefined" && window.FFmpegWASM?.FFmpeg) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-appliory-ffmpeg="1"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("Could not load FFmpeg script.")),
      );
      return;
    }
    const script = document.createElement("script");
    script.src = "/vendor/ffmpeg/ffmpeg.js";
    script.async = true;
    script.dataset.applioryFfmpeg = "1";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load FFmpeg script."));
    document.head.appendChild(script);
  });
}

const MAX_VIDEO_MB = 200;

const human = (n: number) =>
  n < 1024 * 1024
    ? (n / 1024).toFixed(1) + " KB"
    : (n / 1024 / 1024).toFixed(2) + " MB";

const formatDuration = (sec: number) => {
  if (!Number.isFinite(sec) || sec <= 0) return "";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

type CompressionMode = "level" | "target";
type LevelKey = "light" | "balanced" | "strong";

const LEVELS: Record<
  LevelKey,
  {
    label: string;
    sub: string;
    crf: number;
    maxHeight: number;
  }
> = {
  light: {
    label: "Light (~30% smaller)",
    sub: "Best visual quality · Original resolution",
    crf: 24,
    maxHeight: 0,
  },
  balanced: {
    label: "Balanced (~55% smaller)",
    sub: "Recommended · Sharp 720p HD",
    crf: 28,
    maxHeight: 720,
  },
  strong: {
    label: "Maximum (~75% smaller)",
    sub: "Smallest file · 480p for portals & WhatsApp",
    crf: 32,
    maxHeight: 480,
  },
};

function parseDurationFromLogs(logs: string[]): number {
  for (const line of logs) {
    const m = line.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (m) {
      return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    }
  }
  return 0;
}

export default function VideoCompressor() {
  const inputRef = useRef<HTMLInputElement>(null);
  const ffmpegRef = useRef<FFmpegInstance | null>(null);
  const cancelledRef = useRef(false);

  const [file, setFile] = useState<File | null>(null);
  const [meta, setMeta] = useState<{
    width: number;
    height: number;
    duration: number;
  } | null>(null);

  const [mode, setMode] = useState<CompressionMode>("level");
  const [level, setLevel] = useState<LevelKey>("balanced");
  const [maxHeight, setMaxHeight] = useState<number>(720);
  const [targetMB, setTargetMB] = useState<number>(10);

  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputName, setOutputName] = useState("");

  useEffect(() => {
    return () => {
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [outputUrl]);

  function selectLevel(key: LevelKey) {
    setMode("level");
    setLevel(key);
    setMaxHeight(LEVELS[key].maxHeight);
  }

  function clearAll() {
    cancelledRef.current = true;
    try {
      ffmpegRef.current?.terminate();
      ffmpegRef.current = null;
    } catch {
      // ignore
    }
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setFile(null);
    setMeta(null);
    setOutputBlob(null);
    setOutputUrl("");
    setOutputName("");
    setProgress(0);
    setStatusText("");
    setBusy(false);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleFiles(files: FileList | File[] | null) {
    if (!files?.length || busy) return;
    const f = files[0];
    setError("");
    if (outputUrl) {
      URL.revokeObjectURL(outputUrl);
      setOutputUrl("");
    }
    setOutputBlob(null);

    const isVideo =
      f.type.startsWith("video/") ||
      /\.(mp4|webm|mov|m4v|mkv|avi|flv|wmv|3gp|mpeg|mpg|ts)$/i.test(f.name);
    if (!isVideo) {
      setError("Please select a video file (MP4, MOV, MKV, AVI, WebM, etc.).");
      return;
    }
    if (f.size > MAX_VIDEO_MB * 1024 * 1024) {
      setError(`This browser tool supports videos up to ${MAX_VIDEO_MB} MB per file.`);
      return;
    }

    // Set file immediately — never reject if <video> tag can't preview H.265/MKV/AVI,
    // because FFmpeg.wasm handles all codecs natively.
    setFile(f);
    setMeta(null);

    // Suggest a sensible default target MB (~half of original, clamped 2..50 MB)
    const origMB = f.size / (1024 * 1024);
    setTargetMB(Math.max(2, Math.min(50, Math.round((origMB * 0.45) * 10) / 10)));

    // Best-effort metadata read via <video> for quick duration/resolution display
    const probeUrl = URL.createObjectURL(f);
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.muted = true;
    probe.playsInline = true;
    probe.onloadedmetadata = () => {
      if (probe.videoWidth && probe.videoHeight) {
        setMeta({
          width: probe.videoWidth,
          height: probe.videoHeight,
          duration: Number.isFinite(probe.duration) ? probe.duration : 0,
        });
      }
      URL.revokeObjectURL(probeUrl);
    };
    probe.onerror = () => {
      URL.revokeObjectURL(probeUrl);
    };
    probe.src = probeUrl;
  }

  async function ensureFFmpeg(): Promise<FFmpegInstance> {
    if (ffmpegRef.current && ffmpegRef.current.loaded) {
      return ffmpegRef.current;
    }
    await loadFFmpegScript();
    const FFmpegCtor = window.FFmpegWASM?.FFmpeg;
    if (!FFmpegCtor) {
      throw new Error("Video compression engine failed to initialize.");
    }
    const ffmpeg = new FFmpegCtor();
    ffmpegRef.current = ffmpeg;

    const cdns = [
      "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd",
      "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd",
    ];

    let lastErr: unknown = null;
    for (const baseURL of cdns) {
      try {
        await ffmpeg.load({
          coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
          wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
        });
        return ffmpeg;
      } catch (e) {
        lastErr = e;
      }
    }
    if (lastErr instanceof Error) throw lastErr;
    throw new Error(
      typeof lastErr === "string" && lastErr
        ? lastErr
        : "Could not load video compression engine.",
    );
  }

  async function compressVideo() {
    if (!file || busy) return;
    setError("");
    setBusy(true);
    setProgress(0);
    cancelledRef.current = false;

    const logs: string[] = [];

    try {
      setStatusText("Loading video compression engine (one-time download ~30 MB)...");
      const ffmpeg = await ensureFFmpeg();
      if (cancelledRef.current) return;

      ffmpeg.on("log", ({ message }) => {
        logs.push(message);
      });
      ffmpeg.on("progress", ({ progress: p }) => {
        if (Number.isFinite(p) && p >= 0 && p <= 1) {
          setProgress(Math.min(99, Math.round(p * 100)));
        }
      });

      setStatusText("Preparing your video...");
      const extMatch = file.name.match(/\.([a-zA-Z0-9]+)$/);
      const inputExt = extMatch ? extMatch[1].toLowerCase() : "mp4";
      const inputName = `input.${inputExt}`;
      const outputFileName = "output.mp4";

      await ffmpeg.writeFile(inputName, new Uint8Array(await file.arrayBuffer()));
      if (cancelledRef.current) return;

      let durationSec = meta?.duration || 0;
      if (mode === "target" && durationSec <= 0) {
        // Quick probe via ffmpeg to read duration for HEVC/MKV/AVI files
        try {
          await ffmpeg.exec(["-i", inputName]);
        } catch {
          // ffmpeg exits non-zero with no output file; duration is in logs
        }
        durationSec = parseDurationFromLogs(logs);
      }

      const args: string[] = ["-i", inputName];

      // Scale filter (ensure even width & height for H.264)
      if (maxHeight > 0) {
        args.push("-vf", `scale=-2:'min(${maxHeight},ih)'`);
      } else {
        args.push("-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2");
      }

      args.push("-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p");

      if (mode === "target" && durationSec > 0) {
        // Reserve ~96 kbps for audio, rest for video
        const audioKbps = 96;
        const totalKbps = Math.floor((targetMB * 8192) / durationSec);
        const videoKbps = Math.max(120, totalKbps - audioKbps);
        args.push(
          "-b:v",
          `${videoKbps}k`,
          "-maxrate",
          `${Math.round(videoKbps * 1.25)}k`,
          "-bufsize",
          `${videoKbps * 2}k`,
          "-c:a",
          "aac",
          "-b:a",
          `${audioKbps}k`,
        );
      } else {
        const crf = mode === "level" ? LEVELS[level].crf : 28;
        args.push("-crf", String(crf), "-c:a", "aac", "-b:a", "96k");
      }

      args.push("-movflags", "+faststart", "-y", outputFileName);

      setStatusText("Compressing video locally in your browser...");
      const exitCode = await ffmpeg.exec(args);
      if (cancelledRef.current) return;

      if (exitCode !== 0) {
        throw new Error(
          "Video compression failed for this file. Try lowering the resolution or using another preset.",
        );
      }

      const data = await ffmpeg.readFile(outputFileName);
      const bytes =
        data instanceof Uint8Array
          ? new Uint8Array(data)
          : new TextEncoder().encode(String(data));
      const blob = new Blob([bytes], { type: "video/mp4" });

      // Clean up virtual filesystem memory
      await ffmpeg.deleteFile(inputName).catch(() => {});
      await ffmpeg.deleteFile(outputFileName).catch(() => {});

      const baseName = file.name.replace(/\.[^.]+$/, "");
      const outName = `${baseName}-compressed.mp4`;

      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputBlob(blob);
      setOutputUrl(URL.createObjectURL(blob));
      setOutputName(outName);
      setProgress(100);
      setStatusText("");
      toast.success("Video compressed locally in your browser!");
    } catch (e) {
      if (!cancelledRef.current) {
        setError(
          e instanceof Error
            ? e.message
            : "Could not compress this video in your browser.",
        );
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel panel-body" style={{ maxWidth: 920, margin: "0 auto 36px" }}>
      <input
        ref={inputRef}
        type="file"
        accept="video/*,.mp4,.mov,.mkv,.avi,.webm,.m4v,.flv,.wmv,.3gp"
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      {!file ? (
        <div
          className={drag ? "dropzone drag" : "dropzone"}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            handleFiles(e.dataTransfer.files);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
          }}
        >
          <UploadCloud size={32} />
          <strong>Select or drop any video file to compress</strong>
          <span>
            Supports MP4, MOV (iPhone HEVC), MKV, AVI, WebM up to {MAX_VIDEO_MB} MB · 100% private, zero uploads
          </span>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 20 }}>
          {/* Selected file summary */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              paddingBottom: 14,
              borderBottom: "1px solid var(--line)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Film size={20} color="var(--accent)" />
              <div>
                <strong style={{ display: "block", fontSize: 15 }}>{file.name}</strong>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>
                  Original size: <strong>{human(file.size)}</strong>
                  {meta?.width ? ` · ${meta.width}×${meta.height} px` : ""}
                  {meta?.duration ? ` · ${formatDuration(meta.duration)}` : ""}
                </span>
              </div>
            </div>
            <button type="button" className="button small" onClick={clearAll}>
              <RotateCcw size={14} /> Choose another video
            </button>
          </div>

          {/* Ask user how much they want to compress */}
          <div>
            <strong style={{ display: "block", fontSize: 15, marginBottom: 10 }}>
              How much do you want to compress this video?
            </strong>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
              <button
                type="button"
                disabled={busy}
                onClick={() => setMode("level")}
                className={mode === "level" ? "button dark small" : "button small"}
              >
                By Compression Level (%)
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => setMode("target")}
                className={mode === "target" ? "button dark small" : "button small"}
              >
                By Target File Size (MB)
              </button>
            </div>

            {mode === "level" ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
                {(Object.keys(LEVELS) as LevelKey[]).map((k) => {
                  const active = level === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      disabled={busy}
                      onClick={() => selectLevel(k)}
                      style={{
                        textAlign: "left",
                        padding: "12px 14px",
                        borderRadius: 10,
                        border: active ? "2px solid var(--accent)" : "1px solid var(--line)",
                        background: active ? "var(--green)" : "#fff",
                      }}
                    >
                      <strong style={{ display: "block", fontSize: 13.5, marginBottom: 4 }}>
                        {LEVELS[k].label}
                      </strong>
                      <span style={{ fontSize: 12, color: "var(--muted)", display: "block" }}>
                        {LEVELS[k].sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {[5, 10, 25, 50].map((mb) => (
                    <button
                      key={mb}
                      type="button"
                      disabled={busy}
                      onClick={() => setTargetMB(mb)}
                      className={targetMB === mb ? "button dark small" : "button small"}
                    >
                      Under {mb} MB
                    </button>
                  ))}
                </div>
                <div style={{ maxWidth: 260 }}>
                  <label htmlFor="vc-target-mb" style={{ display: "block", fontWeight: 600, fontSize: 13, marginBottom: 6 }}>
                    Custom target size (MB)
                  </label>
                  <input
                    id="vc-target-mb"
                    type="number"
                    min={1}
                    max={MAX_VIDEO_MB}
                    step={0.5}
                    disabled={busy}
                    value={targetMB}
                    onChange={(e) => setTargetMB(Math.max(1, Number(e.target.value) || 1))}
                    style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid var(--line)" }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Output Resolution Option */}
          <div style={{ maxWidth: 280 }}>
            <label htmlFor="vc-res" style={{ display: "block", fontWeight: 600, fontSize: 13, marginBottom: 6 }}>
              Output resolution
            </label>
            <select
              id="vc-res"
              disabled={busy}
              value={maxHeight}
              onChange={(e) => setMaxHeight(Number(e.target.value))}
              style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid var(--line)" }}
            >
              <option value={0}>Original resolution</option>
              <option value={1080}>1080p Full HD</option>
              <option value={720}>720p HD (Recommended)</option>
              <option value={480}>480p SD (Compact)</option>
              <option value={360}>360p (Smallest)</option>
            </select>
          </div>

          <div className="info-note" style={{ margin: 0 }}>
            <ShieldCheck size={16} />
            <span>
              Outputs a universal <strong>H.264 MP4</strong> file processed 100% on your device. No video leaves your browser.
            </span>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            {!busy ? (
              <button type="button" className="button dark" onClick={compressVideo}>
                Compress Video Now
              </button>
            ) : (
              <button type="button" className="button" onClick={clearAll}>
                <X size={15} /> Cancel ({progress}%)
              </button>
            )}
          </div>

          {busy && (
            <div>
              <div
                style={{
                  height: 8,
                  borderRadius: 99,
                  background: "var(--soft)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progress}%`,
                    background: "var(--accent)",
                    transition: "width 0.2s ease",
                  }}
                />
              </div>
              <p style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 6 }}>
                {statusText} {progress > 0 ? `(${progress}%)` : ""}
              </p>
            </div>
          )}

          {outputBlob && outputUrl && (
            <div
              style={{
                padding: 18,
                borderRadius: 12,
                border: "1px solid var(--accent)",
                background: "var(--green)",
                display: "grid",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <strong style={{ display: "block", fontSize: 15 }}>
                    Compressed: {human(outputBlob.size)}
                  </strong>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>
                    Original: {human(file.size)} ·{" "}
                    {outputBlob.size < file.size
                      ? `Reduced by ${Math.round(((file.size - outputBlob.size) / file.size) * 100)}%`
                      : "Try a lower resolution or smaller target MB"}
                  </span>
                </div>
                <button
                  type="button"
                  className="button dark"
                  onClick={() => download(outputBlob, outputName)}
                >
                  <Download size={16} /> Download Compressed MP4
                </button>
              </div>
              <video
                src={outputUrl}
                controls
                style={{ width: "100%", maxHeight: 360, borderRadius: 8, background: "#000" }}
              />
            </div>
          )}
        </div>
      )}

      {error && (
        <p className="error-inline" role="alert" style={{ marginTop: 14 }}>
          <TriangleAlert size={15} /> {error}
        </p>
      )}
    </section>
  );
}
