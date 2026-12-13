import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { StructuredData } from "@/components/appliory/structured-data";

export const metadata: Metadata = {
  ...pageMetadata(
    "About Appliory – Private Document & Image Tools",
    "Appliory is a free, privacy-first platform for image compression, PDF conversion, file size checking, and application document preparation. Files are processed locally in your browser.",
    "/about",
  ),
  alternates: { canonical: "https://www.appliory.tech/about" },
};

export default function AboutPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumb([
          ["Home", "/"],
          ["About Appliory", "/about"],
        ])}
      />
      <section className="page-hero wrap">
        <span className="eyebrow">ABOUT APPLIORY</span>
        <h1>Private document &amp; image tools built for real applications.</h1>
        <p>
          Appliory is a free, browser-based platform created by Ammar Hassan Malik to help students, job seekers, and professionals prepare compliant files without uploading sensitive documents to third-party servers.
        </p>
      </section>

      <article className="article" style={{ maxWidth: 820, padding: "0 24px 60px" }}>
        <div className="info-note">
          <ShieldCheck size={16} />
          All document and image processing happens locally inside your browser. No document contents are transmitted to Appliory servers.
        </div>

        <h2>Why Appliory Was Built</h2>
        <p>
          Every year, applicants preparing university admissions, international scholarships, visa forms, and public service commission portals (such as PPSC and FPSC) face frustrating upload errors: photographs rejected for exceeding 25 KB or 50 KB, transcripts exceeding page ceilings, or accidentally duplicated attachments.
        </p>
        <p>
          Most free online utilities require uploading personal identity cards, academic degrees, or bank statements to unknown remote servers. Appliory was designed to eliminate that privacy risk by running HTML5 Canvas, PDF.js, and Web Crypto SHA-256 directly on your own device.
        </p>

        <h2>Core Tools &amp; Capabilities</h2>
        <ul>
          <li>
            <strong>Application Document Checker:</strong> Validate missing checklist items, file formats via binary signatures, byte limits, PDF page counts, image dimensions, and SHA-256 duplicates in one workspace.
          </li>
          <li>
            <strong>Image Compressor (20KB, 50KB &amp; Custom KB):</strong> Reduce JPG, PNG, and WebP images toward portal targets while previewing actual output size and visual clarity before downloading.
          </li>
          <li>
            <strong>Passport Photo Maker &amp; Image Resizer:</strong> Format photos to exact pixel dimensions including US DS-160, US Diversity Visa, UK Digital Passport, Pak-Identity, and 35×45 mm print sizes.
          </li>
          <li>
            <strong>PDF to Excel Converter &amp; PDF Page Counter:</strong> Extract tables from text-based PDFs to XLSX/CSV (preserving leading zeros) and count pages or inspect selectable text locally.
          </li>
          <li>
            <strong>File Size Checker &amp; Duplicate File Finder:</strong> Measure exact bytes/KB/MB against custom ceilings and detect identical files by SHA-256 hash.
          </li>
        </ul>

        <h2>Technical Limits &amp; Transparency</h2>
        <p>
          Because processing runs in your browser memory rather than on a remote server cluster, each tool session supports up to <strong>25 MB per file</strong>, <strong>40 files per batch</strong>, and <strong>200 MB total</strong>. Appliory clearly documents what each tool cannot verify: resizing pixels does not guarantee biometric passport approval, text-based PDF extraction does not perform OCR on scanned images, and passing technical checks never guarantees institutional acceptance.
        </p>

        <h2>Who Runs Appliory</h2>
        <p>
          Appliory is developed and maintained by <strong>Ammar Hassan Malik</strong>, a software engineer based in Pakistan. The platform is funded transparently through standard web advertising (Google AdSense) while keeping every tool 100% free with no account or paywall.
        </p>

        <h2>Contact &amp; Policies</h2>
        <p>
          Questions, bug reports, or privacy inquiries are welcome at{" "}
          <a href="mailto:fitduo07@gmail.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            fitduo07@gmail.com
          </a>{" "}
          or via our <Link href="/contact" style={{ color: "var(--accent)", textDecoration: "underline" }}>Contact page</Link>. You can also review our{" "}
          <Link href="/privacy" style={{ color: "var(--accent)", textDecoration: "underline" }}>Privacy Policy</Link> and{" "}
          <Link href="/terms" style={{ color: "var(--accent)", textDecoration: "underline" }}>Terms of Use</Link>.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
          <Link href="/tools" className="button dark">
            Explore All Tools <ArrowUpRight size={15} />
          </Link>
          <Link href="/how-it-works" className="button">
            How It Works
          </Link>
        </div>
      </article>
    </main>
  );
}
