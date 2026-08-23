import type { CSSProperties } from "react";

export type ProductPreviewVariant = "profile" | "report" | "protocol" | "opportunity";

const rows: Record<ProductPreviewVariant, { label: string; value: string; tone?: "accent" | "positive" }[]> = {
  profile: [
    { label: "Experience", value: "4 confirmed entries", tone: "positive" },
    { label: "Education", value: "2 entries" },
    { label: "Skills", value: "12 confirmed skills" },
    { label: "Evidence", value: "6 examples", tone: "accent" },
  ],
  report: [
    { label: "Role fit", value: "Strong foundation", tone: "positive" },
    { label: "Evidence strength", value: "2 priorities", tone: "accent" },
    { label: "Experience depth", value: "Build next" },
    { label: "Application quality", value: "Review separately" },
  ],
  protocol: [
    { label: "Improve the application", value: "Review role summary", tone: "accent" },
    { label: "Strengthen the candidate", value: "Complete portfolio example" },
    { label: "Move the search forward", value: "Add two vacancies" },
    { label: "This week", value: "3 priorities", tone: "positive" },
  ],
  opportunity: [
    { label: "Advert", value: "Imported from public URL", tone: "positive" },
    { label: "Evidence match", value: "5 found · 2 gaps", tone: "accent" },
    { label: "Materials", value: "Tailored copy ready" },
    { label: "Progress", value: "Saved" },
  ],
};

const copy: Record<ProductPreviewVariant, { eyebrow: string; title: string; description: string }> = {
  profile: {
    eyebrow: "Reusable profile",
    title: "Your career evidence",
    description: "One confirmed source for every role and application.",
  },
  report: {
    eyebrow: "Report",
    title: "Your Report",
    description: "Benchmarked against thousands of CVs, cover letters and hiring research.",
  },
  protocol: {
    eyebrow: "Product workspace",
    title: "Protocol",
    description: "The most useful work, scheduled around your target role.",
  },
  opportunity: {
    eyebrow: "Opportunity workspace",
    title: "Junior Operations Coordinator",
    description: "The vacancy, evidence, materials and progress in one place.",
  },
};

const nav = ["Profile", "Report", "Protocol", "Materials", "Opportunities", "Interview"];

const statusStyle = (tone?: "accent" | "positive"): CSSProperties => ({
  color: tone === "positive" ? "#88d89c" : tone === "accent" ? "#aeb5ff" : "var(--text-body)",
  background: tone === "positive" ? "rgba(61,177,94,0.12)" : tone === "accent" ? "rgba(94,106,210,0.18)" : "var(--bg-chip)",
});

export default function ProductPreview({ variant, compact = false }: { variant: ProductPreviewVariant; compact?: boolean }) {
  const active = variant === "profile" ? "Profile" : variant === "report" ? "Report" : variant === "protocol" ? "Protocol" : "Opportunities";
  const content = copy[variant];

  return (
    <div className={`product-preview${compact ? " product-preview-compact" : ""}`} role="img" aria-label={`${content.title} product preview`}>
      <div className="product-preview-topbar">
        <img src="/Branding/es-logo-transparent.png" alt="" className="product-preview-mark" />
        <span className="product-preview-brand">ENTRYSPACES</span>
        <span className="product-preview-role">Operations Coordinator</span>
        <span className="product-preview-avatar">BK</span>
      </div>
      <div className="product-preview-body">
        <aside className="product-preview-sidebar">
          {nav.map((item) => (
            <span key={item} className={item === active ? "is-active" : ""}>{item}</span>
          ))}
        </aside>
        <div className="product-preview-main">
          <div className="product-preview-heading">
            <div>
              <span className="product-preview-eyebrow">{content.eyebrow}</span>
              <h3>{content.title}</h3>
              <p>{content.description}</p>
            </div>
            <span className="product-preview-status">Up to date</span>
          </div>
          <div className="product-preview-grid">
            <div className="product-preview-list">
              {rows[variant].map((row) => (
                <div className="product-preview-row" key={row.label}>
                  <span className="product-preview-check">✓</span>
                  <div>
                    <strong>{row.label}</strong>
                    <span>{row.value}</span>
                  </div>
                  <span className="product-preview-pill" style={statusStyle(row.tone)}>{row.tone === "positive" ? "Ready" : row.tone === "accent" ? "Next" : "Open"}</span>
                </div>
              ))}
            </div>
            <div className="product-preview-focus">
              <span className="product-preview-eyebrow">Next priority</span>
              <strong>{variant === "opportunity" ? "Resolve the strongest evidence gap" : variant === "profile" ? "Confirm your latest project" : variant === "report" ? "Build proof for the key requirement" : "Finish your portfolio example"}</strong>
              <p>{variant === "report" ? "Your Protocol is generated from this Report." : variant === "protocol" ? "When this is complete, add the result to your Evidence library." : "Entryspaces keeps this connected to the role and updates what comes next."}</p>
              <span className="product-preview-action">Open workspace →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
