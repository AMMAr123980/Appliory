/* eslint-disable @next/next/no-img-element -- Local blob preview must stay on-device and cannot use a server image optimizer. */
"use client";
import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  Download,
  X,
  ShieldCheck,
  RotateCcw,
  Check,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";
import { tools, type ToolSlug } from "@/lib/tool-catalog";
import type { LocalDocument } from "@/lib/model";
import { inspectFile, transformImage } from "@/lib/process";
import { download } from "@/lib/reports";
import { filePackError } from "@/lib/file-limits";
import Link from "next/link";
import PDFContentSummary from "./pdf-content-summary";
import { PDFToExcelConverter } from "./pdf-to-excel/converter";
import VideoCompressor from "./video-compressor";

const human = (n: number) =>
  n < 1024 * 1024
    ? (n / 1024).toFixed(1) + " KB"
    : (n / 1024 / 1024).toFixed(2) + " MB";

export default function QuickTool({ slug }: { slug: ToolSlug }) {
  if (slug === "pdf-to-excel") {
    return <PDFToExcelConverter />;
  }
  if (slug === "video-compressor") {
    return <VideoCompressor />;
  }
  const config = tools.find((t) => t.slug === slug)!;
  const isCompressor =
    slug === "image-compressor" ||
    slug === "compress-image-to-20kb" ||
    slug === "compress-image-to-50kb";
  const isResizer = slug === "image-resizer" || slug === "passport-photo-maker";
  const isImage = isCompressor || isResizer;
  const initialTarget =
    slug === "compress-image-to-20kb"
      ? 20
      : slug === "compress-image-to-50kb"
        ? 50
        : 200;
  const [docs, setDocs] = useState<LocalDocument[]>([]);
  const [busy, setBusy] = useState(false),
    [drag, setDrag] = useState(false),
    [error, setError] = useState("");
  const [limit, setLimit] = useState(5),
    [maxPages, setMaxPages] = useState<number | "">(""),
    [width, setWidth] = useState(600),
    [height, setHeight] = useState(600),
    [locked, setLocked] = useState(slug !== "passport-photo-maker"),
    [target, setTarget] = useState(initialTarget),
    [format, setFormat] = useState("image/jpeg");
  const [output, setOutput] = useState<LocalDocument | null>(null),
    [preview, setPreview] = useState(""),
    [sourcePreview, setSourcePreview] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const source = docs[0];
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
      if (sourcePreview) URL.revokeObjectURL(sourcePreview);
    },
    [preview, sourcePreview],
  );
  async function add(files: FileList | File[] | null) {
    if (!files?.length || busy) return;
    const batch = Array.from(files);
    setError("");
    setOutput(null);
    if (isImage && batch.length > 1) {
      setError("Choose one image at a time.");
      return;
    }
    const keep = isImage ? [] : docs;
    const limitError = filePackError(keep, batch);
    if (limitError) {
      setError(limitError);
      if (input.current) input.current.value = "";
      return;
    }
    if (
      slug === "pdf-page-counter" &&
      batch.some((f) => !f.name.toLowerCase().endsWith(".pdf"))
    ) {
      setError("Choose PDF files for the page counter.");
      return;
    }
    setBusy(true);
    try {
      const next: LocalDocument[] = [];
      for (const f of batch) {
        const d = await inspectFile(f, "", {
          content: !["file-size-checker", "duplicate-file-finder"].includes(
            slug,
          ),
        });
        if (isImage && (!d.width || d.error))
          throw new Error("Choose a readable JPG, PNG or WebP image.");
        if (slug === "pdf-page-counter" && d.detected !== "pdf")
          throw new Error(
            "This file does not contain a recognizable PDF signature.",
          );
        next.push(d);
      }
      setDocs([...keep, ...next]);
      if (isImage) {
        if (sourcePreview) URL.revokeObjectURL(sourcePreview);
        setSourcePreview(URL.createObjectURL(next[0].file));
        if (slug !== "passport-photo-maker") {
          setWidth(next[0].width!);
          setHeight(next[0].height!);
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this file.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }
  function resize(axis: "width" | "height", n: number) {
    setOutput(null);
    if (axis === "width") {
      setWidth(n);
      if (locked && source?.width && source.height)
        setHeight(Math.max(1, Math.round((n * source.height) / source.width)));
    } else {
      setHeight(n);
      if (locked && source?.height && source.width)
        setWidth(Math.max(1, Math.round((n * source.width) / source.height)));
    }
  }
  async function create() {
    if (!source) return;
    setError("");
    setOutput(null);
    if (
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      width < 1 ||
      height < 1 ||
      width * height > 25000000 ||
      width > 16384 ||
      height > 16384
    ) {
      setError(
        "Use positive whole-pixel dimensions, up to 16,384 per side and 25 megapixels total.",
      );
      return;
    }
    if (
      (isCompressor || target > 0) &&
      (!Number.isFinite(target) || target < 1 || target > 25000)
    ) {
      setError("Enter a target from 1 to 25,000 KB.");
      return;
    }
    setBusy(true);
    try {
      const f = await transformImage(
        source.file,
        width,
        height,
        format,
        (isCompressor || target > 0) ? target : 0,
      );
      const result = await inspectFile(f);
      setPreview(URL.createObjectURL(f));
      setOutput(result);
      toast.success("Your image is ready to review.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not create image.");
    } finally {
      setBusy(false);
    }
  }
  const duplicateGroups = Object.values(
    docs.reduce<Record<string, LocalDocument[]>>((groups, d) => {
      (groups[d.hash] ??= []).push(d);
      return groups;
    }, {}),
  ).filter((g): g is LocalDocument[] => !!g && g.length > 1);
  const validLimit = Number.isFinite(limit) && limit > 0 && limit <= 25;
  function summary() {
    const data = {
      tool: config.name,
      createdAt: new Date().toISOString(),
      ...(slug === "file-size-checker"
        ? { maximumMB: limit, bytesPerMB: 1048576 }
        : {}),
      files: docs.map((d) => ({
        id: d.id,
        name: d.name,
        size: d.size,
        type: d.type,
        detected: d.detected,
        hash: d.hash,
        pages: d.pages,
        textPages: d.textPages,
        width: d.width,
        height: d.height,
        error: d.error,
        ...(slug === "file-size-checker"
          ? { withinLimit: d.size <= limit * 1024 * 1024 }
          : {}),
      })),
      ...(slug === "duplicate-file-finder"
        ? { duplicateGroups: duplicateGroups.map((g) => g.map((d) => d.name)) }
        : {}),
    };
    download(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
      "appliory-" + slug + ".json",
    );
  }
  return (
    <section
      className="quick-workspace"
      aria-label={config.name + " workspace"}
    >
      <div className="quick-workspace-top">
        <span>
          <ShieldCheck size={16} /> Local processing. No document uploads.
        </span>
        <button
          className="tiny-button"
          disabled={busy || !docs.length}
          onClick={() => {
            setDocs([]);
            setOutput(null);
            if (preview) URL.revokeObjectURL(preview);
            if (sourcePreview) URL.revokeObjectURL(sourcePreview);
            setPreview("");
            setSourcePreview("");
            setError("");
          }}
        >
          <RotateCcw size={15} /> Clear files
        </button>
      </div>
      {slug === "file-size-checker" && (
        <label className="quick-limit">
          Maximum size per file (MB)
          <input
            type="number"
            min="0.01"
            max="25"
            step="0.01"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
          />
          <small>
            Use the exact requirement from your application. 1 MB = 1,048,576
            bytes.
          </small>
        </label>
      )}
      {slug === "pdf-page-counter" && (
        <label className="quick-limit">
          Maximum allowed pages per file (optional compliance check)
          <input
            type="number"
            min="1"
            max="5000"
            placeholder="e.g. 10 (leave empty for page count only)"
            value={maxPages}
            onChange={(e) => setMaxPages(e.target.value === "" ? "" : Math.max(1, parseInt(e.target.value) || 1))}
          />
          <small>
            Specify your portal or application&apos;s maximum page limit per file to compare against actual pages.
          </small>
        </label>
      )}
      <div
        className={"dropzone quick-dropzone " + (drag ? "dragging" : "")}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          void add(e.dataTransfer.files);
        }}
      >
        <span className="upload-symbol">
          <UploadCloud size={28} />
        </span>
        <h2>
          {isImage
            ? "Choose an image to get started"
            : "Add your files to get started"}
        </h2>
        <p>Drag and drop here, or select from your device.</p>
        <button
          className="button dark"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <UploadCloud size={18} />
          {busy
            ? "Reading your files…"
            : isImage
              ? "Choose image"
              : "Choose files"}
        </button>
        <input
          ref={input}
          type="file"
          hidden
          multiple={!isImage}
          accept={config.accepts || undefined}
          aria-label="Select tool files"
          onChange={(e) => void add(e.target.files)}
        />
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, margin: "14px 0 6px", fontSize: 12, color: "#19664b", background: "#eaf5ef", padding: "5px 14px", borderRadius: 20 }}>
          <ShieldCheck size={14} /> 100% In-Browser · Zero cloud uploads · Safe for confidential documents
        </div>
        <small>
          25 MB per file · {isImage ? "JPG, PNG and WebP" : "40 files maximum"} · No registration required
        </small>
      </div>
      {error && (
        <div className="retry-guidance-panel" role="alert" style={{ margin: "16px 24px" }}>
          <h4><TriangleAlert size={16} /> {error}</h4>
          <ul>
            {isCompressor && (
              <li>If the file cannot reach the target size, crop empty paper margins or use <Link href="/tools/image-resizer" style={{ textDecoration: "underline", fontWeight: 600 }}>Image Resizer</Link> to scale down pixel dimensions first.</li>
            )}
            {isImage && (
              <li>For government job portals (PPSC, FPSC), save your image as JPEG (JPG) instead of PNG to achieve significantly smaller file sizes.</li>
            )}
            <li>Verify your document is not password-protected and under 25 MB in size.</li>
            <li>Click <strong>Choose file</strong> again to re-attempt with an alternate image or scan.</li>
          </ul>
        </div>
      )}
      {busy && (
        <p role="status" className="busy">
          Processing on your device. Please keep this tab open.
        </p>
      )}
      {docs.length > 0 && (
        <div className="quick-results">
          <div className="quick-result-title">
            <h2>{isImage ? "Your original image" : "Your results"}</h2>
            {!isImage && (
              <button
                className="button"
                disabled={busy || (slug === "file-size-checker" && !validLimit)}
                onClick={summary}
              >
                <Download size={16} /> Download file details (JSON)
              </button>
            )}
          </div>
          {slug === "file-size-checker" && !validLimit && (
            <p role="alert" className="error-message">
              Enter a maximum size above 0 and up to 25 MB.
            </p>
          )}
          {docs.map((d) => (
            <div key={d.id} className="quick-file-row">
              <div>
                <strong>{d.name}</strong>
                <small>
                  {human(d.size)} · {d.size.toLocaleString()} bytes
                  {d.width ? ` · ${d.width} × ${d.height} px` : ""}
                </small>
                {slug === "pdf-page-counter" && (
                  <p>
                    {d.error ? (
                      <span className="error-message">{d.error}</span>
                    ) : (
                      <>
                        <b>{d.pages} pages</b> · {d.textPages} with selectable text
                        {typeof maxPages === "number" && maxPages > 0 && typeof d.pages === "number" && (
                          <span
                            style={{
                              marginLeft: 8,
                              fontWeight: 600,
                              fontSize: 12,
                              color: d.pages > maxPages ? "#dc2626" : "#16a34a",
                            }}
                          >
                            {d.pages > maxPages
                              ? `(${d.pages - maxPages} page${d.pages - maxPages > 1 ? "s" : ""} over limit of ${maxPages})`
                              : `(✓ Within ${maxPages}-page limit)`}
                          </span>
                        )}
                        {d.textPages !== d.pages && (
                          <span className="review-tag">
                            Manual review needed for pages without text
                          </span>
                        )}
                      </>
                    )}
                  </p>
                )}
                {slug === "file-size-checker" && validLimit && (
                  <span
                    className={
                      "badge " +
                      (d.size <= limit * 1024 * 1024 ? "green" : "red")
                    }
                  >
                    {d.size <= limit * 1024 * 1024
                      ? "Within your selected limit"
                      : "Above your selected limit"}
                  </span>
                )}
              </div>
              <button
                className="icon-button"
                aria-label={"Remove " + d.name}
                disabled={busy}
                onClick={() => {
                  setDocs(docs.filter((x) => x.id !== d.id));
                  setOutput(null);
                }}
              >
                <X size={18} />
              </button>
            </div>
          ))}
          {slug === "pdf-page-counter" && (
            <p className="technical-report-note">
              File details (JSON) contain technical information only. For a
              readable summary of the document’s content, generate it below.
            </p>
          )}
          {slug === "pdf-page-counter" &&
            docs
              .filter((d) => d.detected === "pdf")
              .map((d) => <PDFContentSummary key={d.id} file={d.file} />)}
          {slug === "duplicate-file-finder" && (
            <div className="duplicate-results">
              <h3>
                {docs.length < 2
                  ? "Add at least two files to compare"
                  : duplicateGroups.length
                    ? duplicateGroups.length + " duplicate group(s) found"
                    : "No exact duplicates in these files"}
              </h3>
              {duplicateGroups.map((g, i) => (
                <div key={g[0].hash}>
                  <b>Group {i + 1} — identical file bytes</b>
                  <ul>
                    {g.map((d) => (
                      <li key={d.id}>{d.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p>
                Files are compared by SHA-256. Nothing is automatically deleted.
              </p>
            </div>
          )}
          {isImage && (
            <>
              <fieldset
                className="image-controls"
                disabled={busy}
                aria-label="Image settings"
              >
                <label>
                  Width (px)
                  <input
                    type="number"
                    min="1"
                    max="16384"
                    value={width}
                    onChange={(e) => resize("width", Number(e.target.value))}
                  />
                </label>
                <label>
                  Height (px)
                  <input
                    type="number"
                    min="1"
                    max="16384"
                    value={height}
                    onChange={(e) => resize("height", Number(e.target.value))}
                  />
                </label>
                <label>
                  Output format
                  <select
                    value={format}
                    onChange={(e) => {
                      setFormat(e.target.value);
                      setOutput(null);
                    }}
                  >
                    <option value="image/jpeg">JPEG</option>
                    <option value="image/webp">WebP</option>
                    {!isCompressor && (
                      <option value="image/png">PNG</option>
                    )}
                  </select>
                </label>
                {(isCompressor || slug === "image-resizer") && (
                  <label>
                    Target size (KB) {slug === "image-resizer" ? "(Optional)" : ""}
                    <input
                      type="number"
                      min="1"
                      max="25000"
                      placeholder={slug === "image-resizer" ? "e.g. 100" : "e.g. 50"}
                      value={target || ""}
                      onChange={(e) => {
                        setTarget(e.target.value === "" ? 0 : Number(e.target.value));
                        setOutput(null);
                      }}
                    />
                  </label>
                )}
              </fieldset>
              {isCompressor && (
                <div className="preset-block">
                  <span className="preset-title">Quick Target Presets:</span>
                  <div className="preset-chips">
                    {[
                      { kb: 20, tag: "20 KB", note: "Govt jobs" },
                      { kb: 50, tag: "50 KB", note: "Portals" },
                      { kb: 100, tag: "100 KB", note: "Admissions" },
                      { kb: 200, tag: "200 KB", note: "Standard" },
                      { kb: 500, tag: "500 KB", note: "Email" },
                    ].map((item) => (
                      <button
                        key={item.kb}
                        type="button"
                        className={`chip-button ${target === item.kb ? "active" : ""}`}
                        onClick={() => {
                          setTarget(item.kb);
                          setOutput(null);
                        }}
                      >
                        <b>{item.tag}</b>
                        <small>{item.note}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {isResizer && (
                <div className="preset-block">
                  <span className="preset-title">Standard Size Presets:</span>
                  <div className="preset-chips">
                    {(slug === "passport-photo-maker"
                      ? [
                          { label: "US DS-160 Digital (600–1200px, max 240KB)", w: 600, h: 600, targetKb: 240 },
                          { label: "US Diversity Visa (600×600, max 240KB)", w: 600, h: 600, targetKb: 240 },
                          { label: "UK Digital Passport (600×750, 50KB–10MB)", w: 600, h: 750, targetKb: 0 },
                          { label: "UK Visa Digital (600×750, 50KB–6MB)", w: 600, h: 750, targetKb: 0 },
                          { label: "Pak-Identity (350×467, max 3MB)", w: 350, h: 467, targetKb: 0 },
                          { label: "35×45mm Print (413×531)", w: 413, h: 531, targetKb: 0 },
                        ]
                      : [
                          { label: "Passport (600×600)", w: 600, h: 600, targetKb: 0 },
                          { label: "UK Digital (600×750)", w: 600, h: 750, targetKb: 0 },
                          { label: "Pak-Identity (350×467)", w: 350, h: 467, targetKb: 0 },
                          { label: "35×45mm (413×531)", w: 413, h: 531, targetKb: 0 },
                          { label: "Square (800×800)", w: 800, h: 800, targetKb: 0 },
                          { label: "Full HD (1920×1080)", w: 1920, h: 1080, targetKb: 0 },
                        ]
                    ).map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className={`chip-button ${width === item.w && height === item.h ? "active" : ""}`}
                        onClick={() => {
                          setLocked(false);
                          setWidth(item.w);
                          setHeight(item.h);
                          if ("targetKb" in item && typeof item.targetKb === "number") {
                            setTarget(item.targetKb);
                          }
                          setOutput(null);
                        }}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  {slug === "passport-photo-maker" && (
                    <small style={{ display: "block", marginTop: 8, color: "var(--muted)", fontSize: 12 }}>
                      ℹ️ <strong>US DS-160 Digital:</strong> 600–1200 px square (JPEG, max 240KB). <strong>US Diversity Visa:</strong> Exactly 600×600 px (JPEG, max 240KB). <strong>UK Digital Passport:</strong> Min 600×750 px (50KB to 10MB). <strong>UK Visa Digital:</strong> Min 600×750 px (50KB to 6MB). <strong>Pak-Identity:</strong> 350×467 px (max 3MB). <strong>35×45mm Print:</strong> 413×531 px at 300 DPI. <em>Notice: This preset resizes image dimensions and does not promise biometric acceptance or automatically alter facial appearance.</em>
                    </small>
                  )}
                  {slug === "image-resizer" && (
                    <small style={{ display: "block", marginTop: 8, color: "var(--muted)", fontSize: 12 }}>
                      💡 <strong>Pixel dimensions vs File size:</strong> Width and height adjust resolution in pixels, while target KB independently controls file size compression.
                    </small>
                  )}
                </div>
              )}
              <label className="ratio-lock">
                <input
                  type="checkbox"
                  disabled={busy}
                  checked={locked}
                  onChange={(e) => setLocked(e.target.checked)}
                />{" "}
                Keep original aspect ratio
              </label>
              <button
                className="button dark"
                disabled={busy}
                onClick={() => void create()}
              >
                {busy
                  ? "Creating…"
                  : "Create " +
                    (isResizer ? "resized" : "compressed") +
                    " image"}
              </button>
              {output && (
                <div className="image-output">
                  <div>
                    <h3>Your new image</h3>
                    <p>
                      {output.width} × {output.height} px · {human(output.size)}{" "}
                      · {output.type}
                    </p>
                    {(isCompressor || (slug === "image-resizer" && target > 0)) && (
                      <div
                        className="compression-report-table"
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                          gap: "8px",
                          margin: "12px 0 16px",
                          padding: "12px",
                          background: "var(--surface, #f8fafc)",
                          border: "1px solid var(--line, #e2e8f0)",
                          borderRadius: "8px",
                          textAlign: "center",
                        }}
                      >
                        <div>
                          <small style={{ display: "block", color: "var(--muted)", fontSize: 11 }}>Original size</small>
                          <b style={{ fontSize: 14 }}>{human(source.size)}</b>
                        </div>
                        <div>
                          <small style={{ display: "block", color: "var(--muted)", fontSize: 11 }}>Compressed size</small>
                          <b style={{ fontSize: 14, color: target > 0 && output.size <= target * 1024 ? "#16a34a" : target > 0 ? "#dc2626" : "inherit" }}>
                            {human(output.size)}
                          </b>
                        </div>
                        {target > 0 && (
                          <div>
                            <small style={{ display: "block", color: "var(--muted)", fontSize: 11 }}>Target size</small>
                            <b style={{ fontSize: 14 }}>{target} KB</b>
                          </div>
                        )}
                        <div>
                          <small style={{ display: "block", color: "var(--muted)", fontSize: 11 }}>Space saved</small>
                          <b style={{ fontSize: 14, color: "#16a34a" }}>
                            {output.size < source.size ? `${Math.round((1 - output.size / Math.max(1, source.size)) * 100)}%` : "0%"}
                          </b>
                        </div>
                      </div>
                    )}
                    {isCompressor && (
                      <p
                        className={
                          output.size <= target * 1024
                            ? "success-message"
                            : "error-message"
                        }
                      >
                        {output.size <= target * 1024 ? (
                          <Check size={16} />
                        ) : (
                          <TriangleAlert size={16} />
                        )}{" "}
                        {output.size <= target * 1024
                          ? `Target reached: ${human(output.size)} (Within ${target} KB limit).`
                          : "Target not reached. Try smaller dimensions."}{" "}
                        Original: {human(source.size)}.
                      </p>
                    )}
                    {isCompressor && (
                      <p
                        className={
                          output.size > source.size
                            ? "summary-warning"
                            : "success-message"
                        }
                      >
                        {output.size > source.size
                          ? "The output is larger than your original. Keep the original or reduce dimensions."
                          : `${Math.round((1 - output.size / Math.max(1, source.size)) * 100)}% smaller than your original.`}
                      </p>
                    )}
                    <button
                      className="button dark"
                      onClick={() => download(output.file, output.name)}
                    >
                      <Download size={17} />
                      Download image
                    </button>
                    <div className="next-action-card">
                      <span>Preparing other application documents?</span>
                      <div className="next-action-links">
                        <Link href="/tools/pdf-page-counter" className="button small">
                          Count PDF pages
                        </Link>
                        <Link href="/tools/file-size-checker" className="button small">
                          Check file size limits
                        </Link>
                        <Link href="/tool" className="button small dark">
                          Document checklist
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "flex-start", marginTop: "12px", width: "100%" }}>
                    {sourcePreview && (
                      <div style={{ flex: "1 1 200px", textAlign: "center", background: "var(--surface, #f8fafc)", padding: "10px", borderRadius: 8, border: "1px solid var(--line)" }}>
                        <small style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "var(--muted)" }}>Before (Original: {human(source.size)})</small>
                        <img src={sourcePreview} alt="Original uploaded file before processing" style={{ maxWidth: "100%", maxHeight: 220, objectFit: "contain", borderRadius: 4 }} />
                      </div>
                    )}
                    {preview && (
                      <div style={{ flex: "1 1 200px", textAlign: "center", background: "var(--surface, #f8fafc)", padding: "10px", borderRadius: 8, border: "1px solid var(--accent)" }}>
                        <small style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "var(--accent)" }}>After (Processed: {human(output.size)})</small>
                        <img src={preview} alt="Processed output preview" style={{ maxWidth: "100%", maxHeight: 220, objectFit: "contain", borderRadius: 4 }} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
