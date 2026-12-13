import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Clock, Globe, HelpCircle } from "lucide-react";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { StructuredData } from "@/components/appliory/structured-data";

export const metadata: Metadata = {
  ...pageMetadata(
    "Contact Appliory – Questions, Feedback & Support",
    "Contact Appliory for questions, bug reports, or feedback. Email fitduo07@gmail.com or call +92 321 5772078. We respond within 2 business days.",
    "/contact",
  ),
  alternates: { canonical: "https://www.appliory.tech/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumb([
          ["Home", "/"],
          ["Contact", "/contact"],
        ])}
      />
      <section className="page-hero wrap">
        <span className="eyebrow">HELP &amp; SUPPORT</span>
        <h1>Contact Appliory</h1>
        <p>
          Have a question about preparing your application files, found a bug in a tool, or want to suggest a new feature or checklist? Reach out directly — every message is read and answered within 2 business days.
        </p>
      </section>

      <article className="article" style={{ maxWidth: 820, padding: "0 24px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 32 }}>
          <div className="panel panel-body">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <Mail size={18} color="var(--accent)" />
              <h2 style={{ margin: 0, fontSize: 16 }}>Email Support</h2>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--muted)" }}>
              General inquiries, bug reports, and privacy requests:
            </p>
            <a href="mailto:fitduo07@gmail.com" style={{ fontWeight: 600, color: "var(--accent)", textDecoration: "underline" }}>
              fitduo07@gmail.com
            </a>
          </div>

          <div className="panel panel-body">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <Phone size={18} color="var(--accent)" />
              <h2 style={{ margin: 0, fontSize: 16 }}>Phone / WhatsApp</h2>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--muted)" }}>
              Direct developer support line (Pakistan):
            </p>
            <a href="tel:+923215772078" style={{ fontWeight: 600, color: "var(--accent)", textDecoration: "underline" }}>
              +92 321 5772078
            </a>
          </div>
        </div>

        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", fontSize: 13, color: "var(--muted)", marginBottom: 28 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Clock size={14} /> Typical response: Within 2 business days
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Globe size={14} /> Languages supported: English &amp; Urdu
          </span>
        </div>

        <h2>How to Report a Tool Issue</h2>
        <p>
          Because Appliory tools run inside your own browser rather than on our servers, we cannot see errors that happen on your device unless you describe them. To help us reproduce and fix an issue quickly, please include:
        </p>
        <ul>
          <li><strong>The specific tool URL</strong> (for example, Image Compressor, 20KB Compressor, or PDF to Excel Converter).</li>
          <li><strong>File format &amp; approximate size</strong> (for example, a 3.2 MB PNG photo or a 12-page text-based PDF) — please do <em>not</em> email sensitive personal identity documents unless necessary.</li>
          <li><strong>Your browser and device</strong> (for example, Chrome on Windows, Safari on iPhone, or Chrome on Android).</li>
          <li><strong>What happened vs. what you expected</strong> (for example, a specific error message or unexpected output size).</li>
        </ul>

        <h2>Official Portal Corrections &amp; Content Feedback</h2>
        <p>
          Application portals such as PPSC, FPSC, HEC, UKVI, and US Department of State periodically update their photo dimensions or file-size limits. If you spot an outdated limit in any of our guides or presets, please email us with the official portal link so we can verify and update our documentation promptly.
        </p>

        <h2>Privacy &amp; Data Inquiries</h2>
        <p>
          Appliory does not store or upload the files you process in our tools. For questions regarding Google Analytics, Google AdSense cookies, or GDPR/CCPA rights, please review our{" "}
          <Link href="/privacy" style={{ color: "var(--accent)", textDecoration: "underline" }}>Privacy Policy</Link> or email{" "}
          <a href="mailto:fitduo07@gmail.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>fitduo07@gmail.com</a> with the subject line <em>Privacy Inquiry</em>.
        </p>

        <div style={{ marginTop: 28 }}>
          <Link href="/faq" className="button">
            <HelpCircle size={15} /> Read Frequently Asked Questions
          </Link>
        </div>
      </article>
    </main>
  );
}
