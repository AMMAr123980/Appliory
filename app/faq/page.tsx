import type { Metadata } from "next";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";
import { faqs } from "@/lib/content";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { StructuredData } from "@/components/appliory/structured-data";

export const metadata: Metadata = {
  ...pageMetadata(
    "Frequently Asked Questions – Appliory Tools",
    "Answers to common questions about Appliory's document and image tools: privacy, file limits, how compression works, what gets checked, and more.",
    "/faq",
  ),
  alternates: { canonical: "https://www.appliory.tech/faq" },
};

export default function FaqPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumb([
          ["Home", "/"],
          ["FAQ", "/faq"],
        ])}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <section className="page-hero wrap">
        <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
        <h1>Answers about checks, privacy &amp; limits.</h1>
        <p>
          Everything you need to know about how Appliory processes files in your browser, what our tools can verify, and where manual review is still required.
        </p>
      </section>

      <section className="wrap content-section" style={{ maxWidth: 820 }}>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={17} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>

        <div className="cta-band" style={{ margin: "40px 0 0", maxWidth: "none" }}>
          <div>
            <h2>Still have a question?</h2>
            <p>Reach out directly or explore how our local browser architecture works.</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/contact" className="button dark">
              Contact Us <ArrowUpRight size={15} />
            </Link>
            <Link href="/how-it-works" className="button">
              How It Works
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
