import Link from "next/link";
import { FileText, ArrowUpRight } from "lucide-react";
import { guides } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Application Preparation Guides — Document & File Tips",
  "Practical step-by-step guides for preparing scholarship, university, and job application documents, resizing photos, and verifying PDF page counts with privacy.",
  "/guides",
);
export default function Page() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">A LITTLE KNOW-HOW GOES A LONG WAY</span>
        <h1>
          Good preparation.
          <br />
          Fewer last-minute surprises.
        </h1>
        <p>
          Practical, straightforward guides for getting your application
          documents in order.
        </p>
      </section>
      <section className="content-section wrap">
        <div className="guide-grid">
          {guides.map((g) => (
            <Link key={g.slug} className="guide-card" href={"/guides/" + g.slug}>
              <div className="guide-visual">
                <FileText />
                <span>THE PREPARATION NOTES</span>
              </div>
              <div className="guide-body">
                <span className="eyebrow">
                  {g.category} · {g.read}
                </span>
                <h2>{g.title}</h2>
                <p>{g.intro}</p>
                <span className="text-link">
                  Read the guide <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <article className="article" style={{ maxWidth: "none", padding: "48px 0 16px" }}>
          <h2>Why technical document preparation matters</h2>
          <p>
            Whether you are applying for a competitive government position, a fully funded international scholarship, or a university degree program, online portals enforce automated validation rules at upload time. A file that fails a portal&apos;s size ceiling, page limit, format signature, or pixel requirement can block your submission right before a deadline.
          </p>
          <p>
            Appliory&apos;s preparation guides are written to bridge the gap between vague portal instructions and practical technical steps. Each guide explains what portals actually check, how to spot common issues like scanned image-only PDFs or oversized PNG portraits, and which browser-based tool solves each problem locally without uploading sensitive identity documents to third-party servers.
          </p>
          <h3>Key areas covered across these guides</h3>
          <ul>
            <li>
              <strong>Scholarship &amp; University Document Packs:</strong> Structuring transcripts, degrees, statements of purpose, recommendation letters, and official verification links before submission.
            </li>
            <li>
              <strong>PDF Page Counts &amp; Selectable Text:</strong> Verifying CV and proposal page limits and spotting scanned PDFs that lack a searchable text layer.
            </li>
            <li>
              <strong>Image Dimensions &amp; KB Limits:</strong> Understanding the difference between pixel width/height, print DPI, and byte-level file size for portraits, signatures, and ID scans.
            </li>
            <li>
              <strong>Duplicate &amp; File Hygiene:</strong> Using SHA-256 checksums to catch accidentally duplicated documents before submitting multi-file packs.
            </li>
          </ul>
        </article>
      </section>
    </>
  );
}
