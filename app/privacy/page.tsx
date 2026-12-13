import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { StructuredData } from "@/components/appliory/structured-data";

export const metadata: Metadata = {
  ...pageMetadata(
    "Privacy Policy – Appliory",
    "Appliory Privacy Policy: how we collect analytics data, use cookies, serve ads, and protect your privacy. Files are always processed locally in your browser.",
    "/privacy",
  ),
  alternates: { canonical: "https://www.appliory.tech/privacy" },
};

export default function PrivacyPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumb([
          ["Home", "/"],
          ["Privacy Policy", "/privacy"],
        ])}
      />
      <section className="page-hero wrap">
        <span className="eyebrow">PRIVACY &amp; DATA DISCLOSURE</span>
        <h1>Privacy Policy</h1>
        <p>
          Last updated: 20 November 2026 · Applies to all users of <strong>www.appliory.tech</strong>.
        </p>
      </section>

      <article className="article" style={{ maxWidth: 820, padding: "0 24px 60px" }}>
        <div className="info-note">
          <ShieldCheck size={16} />
          Your document and image contents are never uploaded to Appliory servers. All file processing runs locally inside your web browser.
        </div>

        <h2>1. Overview</h2>
        <p>
          Appliory (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a web platform operated by Ammar Hassan Malik. This Privacy Policy explains what data is collected when you visit <strong>www.appliory.tech</strong>, how it is used, how cookies and advertising partners operate, and what rights you have.
        </p>
        <p>
          All file processing — image compression, resizing, passport photo formatting, PDF page counting, PDF-to-Excel table extraction, file size checking, and SHA-256 duplicate hashing — runs entirely in your browser using JavaScript. We have no technical access to the contents of files you open in our tools.
        </p>

        <h2>2. Information We Collect</h2>
        <h3>2a. Analytics Data (Automatically Collected)</h3>
        <p>We use standard web analytics services to understand traffic and improve site usability. These services may collect pages visited, time on page, browser and OS type, approximate country/city derived from IP address, referrer URL, and anonymized session identifiers:</p>
        <ul>
          <li>
            <strong>Google Analytics 4 (GA4)</strong> — Measurement ID: <code>G-JF7MCP0VK5</code>. Governed by{" "}
            <a href="https://www.google.com/policies/privacy/partners/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
              Google Privacy &amp; Terms
            </a>.
          </li>
          <li><strong>Ahrefs Web Analytics</strong> — Privacy-conscious traffic measurement.</li>
          <li><strong>Vercel Analytics</strong> — Server-side performance and hosting telemetry provided by Vercel Inc.</li>
        </ul>

        <h3>2b. Advertising Data (Google AdSense)</h3>
        <p>
          We use <strong>Google AdSense</strong> (Publisher ID: <code>ca-pub-4368605380975029</code>) to display advertisements that keep Appliory free. Third parties, including Google, may place and read cookies in your browser or use web beacons and IP addresses to serve ads based on your prior visits to this website or other websites.
        </p>
        <p>
          To learn how Google uses data when you use partner sites or to opt out of personalized advertising, visit{" "}
          <a href="https://www.google.com/policies/privacy/partners/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            www.google.com/policies/privacy/partners/
          </a>{" "}
          or adjust your preferences at{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            adssettings.google.com
          </a>.
        </p>

        <h3>2c. Information You Provide Voluntarily</h3>
        <p>
          If you contact us by email, we receive your email address and message content solely to respond to your inquiry. We do not add your email to marketing lists or share it with third-party brokers.
        </p>

        <h2>3. Cookies &amp; Consent Mode v2</h2>
        <p>
          Cookies are small text files stored in your browser. Analytics cookies (Google Analytics) and advertising cookies (Google AdSense) may be used on this site. Our Google tag implementation uses <strong>Consent Mode v2</strong>, where <code>ad_storage</code>, <code>ad_user_data</code>, and <code>ad_personalization</code> default to denied until consent is granted, while <code>analytics_storage</code> supports aggregate traffic measurement. You can also block or clear cookies anytime in your browser settings.
        </p>

        <h2>4. How We Use Collected Data &amp; Retention</h2>
        <p>
          We use analytics and operational data to monitor tool reliability, improve content accuracy, display advertisements, and answer support messages. We never sell personal data or build individual profiles. Google Analytics retains event data for 14 months by default, and support emails are retained for up to 12 months.
        </p>

        <h2>5. Your Rights (GDPR &amp; CCPA)</h2>
        <p>
          Depending on your jurisdiction, you may request access to, correction of, or deletion of personal data we hold (such as support emails), or object to processing. Email{" "}
          <a href="mailto:fitduo07@gmail.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>fitduo07@gmail.com</a>{" "}
          with the subject line <em>Privacy Request</em>.
        </p>

        <h2>6. Children&rsquo;s Privacy</h2>
        <p>
          Appliory is not directed at children under 13, and we do not knowingly collect personal information from children under 13.
        </p>

        <h2>7. Contact Information</h2>
        <p>
          <strong>Ammar Hassan Malik</strong> · Appliory (appliory.tech)<br />
          Email: <a href="mailto:fitduo07@gmail.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>fitduo07@gmail.com</a> · Phone: <a href="tel:+923215772078" style={{ color: "var(--accent)", textDecoration: "underline" }}>+92 321 5772078</a>
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          <Link href="/about" style={{ textDecoration: "underline" }}>About Appliory</Link> ·{" "}
          <Link href="/terms" style={{ textDecoration: "underline" }}>Terms of Use</Link> ·{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>Contact</Link>
        </p>
      </article>
    </main>
  );
}
