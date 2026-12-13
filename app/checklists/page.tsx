import Link from "next/link";
import {
  GraduationCap,
  School,
  BriefcaseBusiness,
  ArrowUpRight,
  Plus,
  Info,
} from "lucide-react";
import { templates } from "@/lib/model";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Editable Application Checklists — Scholarships, Universities & Jobs",
  "Download and customize ready-to-use document checklists for university admissions, job portals, and scholarships. Adapt to official requirements with 100% privacy.",
  "/checklists",
);
export default function Page() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">A HEAD START, NOT A RULEBOOK</span>
        <h1>
          Every next chapter
          <br />
          starts with a little preparation.
        </h1>
        <p>
          Choose a checklist that fits your opportunity. Make it yours with the
          requirements that actually matter.
        </p>
      </section>
      <section className="content-section wrap">
        <div className="template-grid">
          {templates.map((t, i) => {
            const Icon = [GraduationCap, School, BriefcaseBusiness][i];
            return (
              <Link
                className={"template-card " + t.slug}
                key={t.slug}
                href={"/checklists/" + t.slug}
              >
                <span className="template-icon">
                  <Icon size={28} />
                </span>
                <span className="template-kind">EDITABLE STARTER</span>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                <div>
                  <span>{t.items.length} configurable items</span>
                  <span className="arrow-circle">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="info-note">
          <Info size={15} />
          These templates are general examples. They are not official or
          institution-approved checklists. Verify the current instructions and
          update every requirement before checking your documents.
        </div>

        <article className="article" style={{ maxWidth: "none", padding: "36px 0 12px" }}>
          <h2>How to prepare an error-free application document pack</h2>
          <p>
            Online admission, scholarship, and recruitment portals reject thousands of applications every cycle not because of missing qualifications, but because of technical file errors: a CV that exceeds a 2-page limit, a scanned transcript saved as a 12 MB image instead of a PDF, a portrait photo that misses portal pixel rules, or an accidentally duplicated attachment uploaded into two different slots.
          </p>
          <p>
            Using a structured checklist before you open the submission portal lets you verify every rule in one place. Each Appliory starter template loads directly into the browser-based Document Checker so you can adjust allowed file extensions, maximum MB limits, PDF page ceilings, and required photo dimensions to match your exact official advertisement.
          </p>

          <h3>Choosing the right starter checklist</h3>
          <ul>
            <li>
              <strong>Scholarship Application Checklist:</strong> Built for multi-document packs such as HEC, Fulbright, Chevening, Erasmus Mundus, DAAD, and Commonwealth applications. Helps you track academic transcripts, degree certificates, statement of purpose (SOP), reference letters, passport bio-page, and English proficiency score reports.
            </li>
            <li>
              <strong>University Admission Checklist:</strong> Designed for undergraduate and postgraduate university portals that enforce strict PDF page counts on personal statements, CV length caps, and exact image dimensions for student ID photos.
            </li>
            <li>
              <strong>Job Application Checklist:</strong> Tailored for public service commissions (such as PPSC and FPSC), testing agencies, and corporate hiring portals where applicants must upload a recent passport photo, CNIC front/back scans, fee receipt or challan, and attested certificates under tight KB limits.
            </li>
          </ul>

          <h3>What technical checks run when you open a checklist?</h3>
          <p>
            Once you select a template and add your files inside your browser, Appliory runs local checks without uploading any document contents to a server: it verifies file sizes in exact bytes, inspects binary file signatures (so a renamed .jpg is not mistakenly uploaded as a .pdf), counts PDF pages and detects image-only scans lacking selectable text, checks image pixel width and height, and calculates SHA-256 hashes to flag identical duplicate files even if they have different filenames.
          </p>
        </article>
        <div
          className="cta-band"
          style={{ margin: "35px 0 0", maxWidth: "none" }}
        >
          <div>
            <h2>Your application is a little different?</h2>
            <p>Start from a blank checklist. Add exactly what you need.</p>
          </div>
          <Link className="button dark" href="/tool?template=custom">
            <Plus size={17} /> Create a custom checklist
          </Link>
        </div>
      </section>
    </>
  );
}
