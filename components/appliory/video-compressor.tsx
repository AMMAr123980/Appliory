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

const MAX_VIDEO_MB = 200;

const human = (n: number) =>
  n < 1024 * 1024
    ? (n / 1024).toFixed(1) + " KB"
    : (n / 1024 / 1024).toFixed(2) + " MB";

const formatDuration = (sec: number) => {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

type PresetKey = "whatsapp" | "balanced" | "high" | "custom";

const PRESETS: Record<
  Exclude<PresetKey, "custom">,
  { label: string; maxHeight: number; bitrateKbps: number; hint: string }
> = {
  whatsapp: {
    label: "WhatsApp / Portal (480p)",
    maxHeight: 480,
    bitrateKbps: 900,
    hint: "Compact size for messaging and strict upload limits",
  },
  balanced: {
    label: "Balanced HD (720p)",
    maxHeight: 720,
    bitrateKbps: 1800,
    hint: "Good balance of visual clarity and smaller file size",
  },
  high: {
    label: "High Quality (1080p)",
    maxHeight: 1080,
    bitrateKbps: 3200,
    hint: "Preserves sharp detail while trimming excess bitrate",
  },
};

function pickMimeType(): { mimeType: string; ext: string } {
  if (typeof MediaRecorder === "undefined") {
    return { mimeType: "", ext: "webm" };
  }
  const candidates: [string, string][] = [
    ["video/mp4;codecs=avc1,mp4a.40.2", "mp4"],
    ["video/mp4", "mp4"],
    ["video/webm;codecs=vp9,opus", "webm"],
    ["video/webm;codecs=vp8,opus", "webm"],
    ["video/webm", "webm"],
  ];
  for (const [mime, ext] of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return { mimeType: mime, ext };
    }
  }
  return { mimeType: "", ext: "webm" };
}

export default function VideoCompressor() {
  const inputRef = useRef<HTMLInputElement>(null);
  const cancelRef = useRef(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const probeRef = useRef<HTMLVideoElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [meta, setMeta] = useState<{
    width: number;
    height: number;
    duration: number;
  } | null>(null);

  const [preset, setPreset] = useState<PresetKey>("balanced");
  const [maxHeight, setMaxHeight] = useState<number>(720);
  const [bitrateKbps, setBitrateKbps] = useState<number>(1800);

  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputName, setOutputName] = useState("");

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [sourceUrl, outputUrl]);

  function applyPreset(key: PresetKey) {
    setPreset(key);
    if (key !== "custom") {
      setMaxHeight(PRESETS[key].maxHeight);
      setBitrateKbps(PRESETS[key].bitrateKbps);
    }
  }

  function clearAll() {
    cancelRef.current = true;
    try {
      recorderRef.current?.stop();
    } catch {
      // ignore
    }
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setFile(null);
    setSourceUrl("");
    setMeta(null);
    setOutputBlob(null);
    setOutputUrl("");
    setOutputName("");
    setProgress(0);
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

    if (!f.type.startsWith("video/") && !/\.(mp4|webm|mov|m4v|mkv)$/i.test(f.name)) {
      setError("Please select a readable video file (MP4, WebM, or MOV).");
      return;
    }
    if (f.size > MAX_VIDEO_MB * 1024 * 1024) {
      setError(`This browser tool supports videos up to ${MAX_VIDEO_MB} MB per file.`);
      return;
    }

    const url = URL.createObjectURL(f);
    const probe = document.createElement("video");
    probeRef.current = probe;
    probe.preload = "auto";
    probe.muted = true;
    probe.playsInline = true;

    let settled = false;
    const acceptMeta = () => {
      if (settled) return;
      if (!probe.videoWidth || !probe.videoHeight) return;
      settled = true;
      probeRef.current = null;
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      setFile(f);
      setSourceUrl(url);
      setMeta({
        width: probe.videoWidth,
        height: probe.videoHeight,
        duration: Number.isFinite(probe.duration) ? probe.duration : 0,
      });
    };

    probe.onloadedmetadata = acceptMeta;
    probe.onloadeddata = acceptMeta;
    probe.onerror = () => {
      if (settled) return;
      settled = true;
      probeRef.current = null;
      URL.revokeObjectURL(url);
      const code = probe.error?.code;
      if (code === 4) {
        setError(
          `Your browser cannot decode "${f.name}" (commonly happens with iPhone H.265/HEVC, ProRes, or MKV codecs). Please use an H.264 MP4 or WebM video, or try another browser.`,
        );
      } else {
        setError(
          `Could not decode "${f.name}". Try an H.264 MP4 or WebM video file.`,
        );
      }
    };
    probe.src = url;
    probe.load();
  }

  async function compressVideo() {
    if (!file || !sourceUrl || !meta || busy) return;
    const { mimeType, ext } = pickMimeType();
    if (typeof MediaRecorder === "undefined" || !mimeType) {
      setError(
        "Your current browser does not support in-browser video encoding (MediaRecorder). Please try Chrome, Edge, or Firefox on desktop.",
      );
      return;
    }

    setError("");
    setBusy(true);
    setProgress(0);
    cancelRef.current = false;

    const video = document.createElement("video");
    video.src = sourceUrl;
    video.playsInline = true;

    try {
      await new Promise<void>((resolve, reject) => {
        video.onloadeddata = () => resolve();
        video.onerror = () => reject(new Error("Could not load video for compression."));
      });

      const scale =
        maxHeight > 0 && meta.height > maxHeight ? maxHeight / meta.height : 1;
      const targetW = Math.max(2, Math.round((meta.width * scale) / 2) * 2);
      const targetH = Math.max(2, Math.round((meta.height * scale) / 2) * 2);

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context unavailable.");

      const canvasStream = canvas.captureStream(30);

      // Route audio silently via Web Audio API so output retains audio without speaker playback
      let audioCtx: AudioContext | null = null;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          audioCtx = new AudioCtx();
          const sourceNode = audioCtx.createMediaElementSource(video);
          const destNode = audioCtx.createMediaStreamDestination();
          sourceNode.connect(destNode);
          destNode.stream.getAudioTracks().forEach((track) => {
            canvasStream.addTrack(track);
          });
        }
      } catch {
        // Proceed video-only if audio capture fails
      }

      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(canvasStream, {
        mimeType,
        videoBitsPerSecond: bitrateKbps * 1000,
        audioBitsPerSecond: 96_000,
      });
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const stopped = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          if (audioCtx) {
            audioCtx.close().catch(() => {});
          }
          if (cancelRef.current) {
            reject(new Error("Compression cancelled."));
            return;
          }
          resolve(new Blob(chunks, { type: mimeType.split(";")[0] }));
        };
        recorder.onerror = () => reject(new Error("MediaRecorder encoding error."));
      });

      recorder.start(250);
      await video.play();

      let rafId = 0;
      const drawFrame = () => {
        if (cancelRef.current) return;
        ctx.drawImage(video, 0, 0, targetW, targetH);
        if (meta.duration > 0) {
          setProgress(
            Math.min(99, Math.round((video.currentTime / meta.duration) * 100)),
          );
        }
        if (!video.paused && !video.ended) {
          rafId = requestAnimationFrame(drawFrame);
        }
      };
      rafId = requestAnimationFrame(drawFrame);

      await new Promise<void>((resolve) => {
        video.onended = () => {
          cancelAnimationFrame(rafId);
          ctx.drawImage(video, 0, 0, targetW, targetH);
          resolve();
        };
      });

      setProgress(100);
      if (recorder.state !== "inactive") recorder.stop();
      const blob = await stopped;

      const baseName = file.name.replace(/\.[^.]+$/, "");
      const outName = `${baseName}-compressed.${ext}`;
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputBlob(blob);
      setOutputUrl(URL.createObjectURL(blob));
      setOutputName(outName);
      toast.success("Video compressed locally in your browser.");
    } catch (e) {
      if (!cancelRef.current) {
        setError(e instanceof Error ? e.message : "Could not compress video.");
      }
    } finally {
      video.pause();
      video.src = "";
      setBusy(false);
    }
  }

  const estimatedBytes =
    meta && meta.duration > 0
      ? ((bitrateKbps + 96) * 1000 * meta.duration) / 8
      : 0;

  return (
    <section className="panel panel-body" style={{ maxWidth: 920, margin: "0 auto 36px" }}>
      <input
        ref={inputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v"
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
          <strong>Select or drop a video file to compress</strong>
          <span>
            Supports MP4, WebM, MOV up to {MAX_VIDEO_MB} MB · 100% browser-based, zero uploads
          </span>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 20 }}>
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
                  Original: {human(file.size)}
                  {meta
                    ? ` · ${meta.width}×${meta.height} px · ${formatDuration(meta.duration)}`
                    : ""}
                </span>
              </div>
            </div>
            <button type="button" className="button small" onClick={clearAll}>
              <RotateCcw size={14} /> Choose another video
            </button>
          </div>

          {/* Preset selector */}
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: 8, fontSize: 14 }}>
              Compression preset
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
              {(Object.keys(PRESETS) as Exclude<PresetKey, "custom">[]).map((k) => {
                const active = preset === k;
                return (
                  <button
                    key={k}
                    type="button"
                    disabled={busy}
                    onClick={() => applyPreset(k)}
                    style={{
                      textAlign: "left",
                      padding: "12px 14px",
                      borderRadius: 10,
                      border: active ? "2px solid var(--accent)" : "1px solid var(--line)",
                      background: active ? "var(--green)" : "#fff",
                    }}
                  >
                    <strong style={{ display: "block", fontSize: 13.5, marginBottom: 4 }}>
                      {PRESETS[k].label}
                    </strong>
                    <span style={{ fontSize: 12, color: "var(--muted)", display: "block" }}>
                      {PRESETS[k].hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fine controls */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <div>
              <label htmlFor="vc-res" style={{ display: "block", fontWeight: 600, fontSize: 13, marginBottom: 6 }}>
                Max height (resolution)
              </label>
              <select
                id="vc-res"
                disabled={busy}
                value={maxHeight}
                onChange={(e) => {
                  setPreset("custom");
                  setMaxHeight(Number(e.target.value));
                }}
                style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid var(--line)" }}
              >
                <option value={0}>Original ({meta?.height ?? "—"}p)</option>
                <option value={1080}>1080p Full HD</option>
                <option value={720}>720p HD (Recommended)</option>
                <option value={480}>480p SD (Compact)</option>
                <option value={360}>360p (Smallest)</option>
              </select>
            </div>

            <div>
              <label htmlFor="vc-bitrate" style={{ display: "block", fontWeight: 600, fontSize: 13, marginBottom: 6 }}>
                Target video bitrate: <strong>{bitrateKbps} kbps</strong>
              </label>
              <input
                id="vc-bitrate"
                type="range"
                min={400}
                max={4500}
                step={100}
                disabled={busy}
                value={bitrateKbps}
                onChange={(e) => {
                  setPreset("custom");
                  setBitrateKbps(Number(e.target.value));
                }}
                style={{ width: "100%" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
                <span>400 kbps (Smaller)</span>
                <span>4500 kbps (Sharper)</span>
              </div>
            </div>
          </div>

          {estimatedBytes > 0 && (
            <div className="info-note" style={{ margin: 0 }}>
              <ShieldCheck size={16} />
              <span>
                Estimated output size: <strong>~{human(estimatedBytes)}</strong> (actual size varies by video motion &amp; browser codec). Encoding runs at 1× playback speed locally in your browser.
              </span>
            </div>
          )}

          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            {!busy ? (
              <button type="button" className="button dark" onClick={compressVideo}>
                Compress Video Now
              </button>
            ) : (
              <button
                type="button"
                className="button"
                onClick={() => {
                  cancelRef.current = true;
                  try {
                    recorderRef.current?.stop();
                  } catch {
                    // ignore
                  }
                }}
              >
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
                Compressing frame by frame in your browser… {progress}% complete. Keep this tab open until finished.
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
                      : "Output is not smaller — try lowering bitrate or resolution"}
                  </span>
                </div>
                <button
                  type="button"
                  className="button dark"
                  onClick={() => download(outputBlob, outputName)}
                >
                  <Download size={16} /> Download Video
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
