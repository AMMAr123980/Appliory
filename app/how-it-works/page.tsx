import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { StructuredData } from "@/components/appliory/structured-data";

export const metadata: Metadata = {
  ...pageMetadata(
    "How Appliory Works – Private, Browser-Based File Tools",
    "Appliory processes all files locally in your browser using JavaScript. No document contents are uploaded. Learn how image compression, PDF tools, and file checking work.",
    "/how-it-works",
  ),
  alternates: { canonical: "https://www.appliory.tech/how-it-works" },
};

const steps = [
  {
    number: "01",
    title: "Select your files locally",
    description:
      "Choose files from your device using the file picker or drag-and-drop. Files load into your browser's local memory — they are never transmitted to any server.",
  },
  {
    number: "02",
    title: "Process directly in your browser",
    description:
      "Appliory runs HTML5 Canvas, PDF.js, and Web Crypto SHA-256 directly inside your browser to compress images, count PDF pages, extract text-based tables, or detect duplicate bytes.",
  },
  {
    number: "03",
    title: "Preview and download the output",
    description:
      "Inspect the actual compressed KB size, pixel dimensions, or extracted Excel table before saving. Everything is generated on your device and downloaded straight to your storage.",
  },
  {
    number: "04",
    title: "Close the tab to clear everything",
    description:
      "Refreshing or closing the browser tab immediately clears selected files from memory. Appliory keeps zero copies of your personal documents.",
  },
];

const toolsList = [
  {
    name: "Image Compressor (20KB, 50KB & Custom)",
    how: "Balances JPEG quality and pixel dimensions using the browser Canvas API. Output size depends on the source image, dimensions, and chosen compression target.",
    limit: "25 MB per file, up to 40 files",
  },
  {
    name: "Image Resizer & Passport Photo Maker",
    how: "Resizes portraits to exact pixel dimensions (such as 600×600, 350×467, or 35×45 mm at 300 DPI). Always verify official biometric lighting and framing rules independently.",
    limit: "25 MB per file",
  },
  {
    name: "File Size Checker",
    how: "Reads exact byte counts in your browser and compares them against binary MB (1,048,576 bytes) or KB limits without inspecting file contents.",
    limit: "Any file format",
  },
  {
    name: "PDF Page Counter & Summary",
    how: "Uses PDF.js in your browser to count pages, flag pages lacking selectable text, and build a local extractive summary without any AI model.",
    limit: "25 MB per file",
  },
  {
    name: "PDF to Excel Converter",
    how: "Extracts positioned text tables from native text-based PDFs into editable XLSX or CSV spreadsheets while preserving leading zeros. Scanned PDFs require OCR.",
    limit: "25 MB per file",
  },
  {
    name: "Duplicate File Finder & Document Checker",
    how: "Hashes selected files with SHA-256 in your browser to detect exact byte-level duplicates and verifies checklist rules against your chosen requirements.",
    limit: "40 files, 25 MB per file, 200 MB batch",
  },
];

export default function HowItWorksPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumb([
          ["Home", "/"],
          ["How It Works", "/how-it-works"],
        ])}
      />
      <section className="page-hero wrap">
        <span className="eyebrow">ARCHITECTURE &amp; PRIVACY</span>
        <h1>How Appliory Works</h1>
        <p>
          Every Appliory tool runs inside your web browser. Your document and image contents are never uploaded to our servers.
        </p>
      </section>

      <article className="article" style={{ maxWidth: 820, padding: "0 24px 60px" }}>
        <div className="info-note">
          <ShieldCheck size={16} />
          Privacy by architecture: your files stay on your device. Standard web analytics and ads still run on pages without accessing your file contents. See our{" "}
          <Link href="/privacy" style={{ textDecoration: "underline", color: "var(--accent)" }}>Privacy Policy</Link>.
        </div>

        <h2>The Four-Step Workflow</h2>
        <div style={{ display: "grid", gap: 14, marginBottom: 32 }}>
          {steps.map((s) => (
            <div key={s.number} className="panel panel-body" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <strong style={{ color: "var(--accent)", fontSize: 18, minWidth: 28 }}>{s.number}</strong>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 16 }}>{s.title}</h3>
                <p style={{ margin: 0, fontSize: 14 }}>{s.description}</p>
              </div>
            </div>
          ))}
        </div>

        <h2>How Each Tool Operates</h2>
        <div style={{ display: "grid", gap: 14, marginBottom: 32 }}>
          {toolsList.map((t) => (
            <div key={t.name} className="finding-row">
              <h3>{t.name}</h3>
              <p>{t.how}</p>
              <small>Session limit: {t.limit}</small>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/tools" className="button dark">
            Browse All Tools <ArrowUpRight size={15} />
          </Link>
          <Link href="/faq" className="button">
            Read FAQ
          </Link>
          <Link href="/about" className="button">
            About Appliory
          </Link>
        </div>
      </article>
    </main>
  );
}
