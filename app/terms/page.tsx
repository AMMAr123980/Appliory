import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { StructuredData } from "@/components/appliory/structured-data";

export const metadata: Metadata = {
  ...pageMetadata(
    "Terms of Use – Appliory",
    "Appliory Terms of Use: rules and disclaimers for using our free document and image tools. Files are processed in your browser. No guarantees on output quality.",
    "/terms",
  ),
  alternates: { canonical: "https://www.appliory.tech/terms" },
};

export default function TermsPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumb([
          ["Home", "/"],
          ["Terms of Use", "/terms"],
        ])}
      />
      <section className="page-hero wrap">
        <span className="eyebrow">TERMS &amp; DISCLAIMERS</span>
        <h1>Terms of Use</h1>
        <p>
          Last updated: 20 November 2026 · Applies to all visitors and users of <strong>www.appliory.tech</strong>.
        </p>
      </section>

      <article className="article" style={{ maxWidth: 820, padding: "0 24px 60px" }}>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using Appliory (&ldquo;the Site&rdquo;), you agree to be bound by these Terms of Use. If you do not agree with any part of these terms, please discontinue using the Site.
        </p>

        <h2>2. Description of Service</h2>
        <p>
          Appliory provides free, browser-based utilities for image compression, image resizing, passport photo formatting, PDF page counting, PDF-to-Excel table extraction, file size verification, duplicate file detection, and application document checklists. All file processing occurs locally inside your web browser with no document uploads to Appliory servers.
        </p>

        <h2>3. No Guarantee of Output or Portal Acceptance</h2>
        <p>
          Tool outputs — including compressed image sizes, resized dimensions, and extracted PDF tables — depend on the original input file, format, content complexity, and your browser environment. Appliory does not guarantee that any specific KB target will be met or that an output file will be accepted by a third-party employer, university, scholarship body, or government portal.
        </p>
        <p>
          Always inspect downloaded files visually and verify current official upload specifications directly on the destination institution&rsquo;s official website before submitting.
        </p>

        <h2>4. Acceptable Use</h2>
        <p>You agree not to use the Site for unlawful purposes, attempt to scrape, overload, or disrupt Site infrastructure, or bypass security restrictions.</p>

        <h2>5. Intellectual Property</h2>
        <p>
          All original editorial guides, interface designs, and branding on Appliory belong to Appliory / Ammar Hassan Malik. Files you open and process inside Appliory tools remain 100% your property; we claim no ownership or license over your documents.
        </p>

        <h2>6. Disclaimers &amp; Limitation of Liability</h2>
        <p>
          The Site is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest extent permitted by law, Appliory is not liable for portal rejections, missed application deadlines, browser memory crashes on oversized files, or indirect damages arising from tool use.
        </p>

        <h2>7. Third-Party Services &amp; Governing Law</h2>
        <p>
          The Site integrates Google Analytics, Google AdSense, Ahrefs Analytics, and Vercel hosting, each governed by its own terms and privacy policies. These Terms are governed by the laws of Pakistan.
        </p>

        <h2>8. Contact</h2>
        <p>
          Questions regarding these Terms may be sent to{" "}
          <a href="mailto:fitduo07@gmail.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>fitduo07@gmail.com</a>.
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          <Link href="/about" style={{ textDecoration: "underline" }}>About Appliory</Link> ·{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link> ·{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>Contact</Link>
        </p>
      </article>
    </main>
  );
}
