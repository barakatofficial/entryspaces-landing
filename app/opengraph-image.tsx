import { ImageResponse } from "next/og";

export const alt = "Entryspaces career and application workspace";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "62px 72px", background: "#010102", color: "#f5f7fa", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 26, fontWeight: 700 }}>ENTRYSPACES</span>
        <span style={{ display: "flex", padding: "10px 16px", borderRadius: 999, background: "#18191a", color: "#aeb5ff", fontSize: 18 }}>Career planning + job applications</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 930 }}>
        <h1 style={{ margin: 0, fontSize: 80, lineHeight: 1.04, fontWeight: 700 }}>Plan your career. <span style={{ color: "#7680db" }}>Build stronger applications.</span></h1>
        <p style={{ margin: "34px 0 0", maxWidth: 850, fontSize: 28, lineHeight: 1.45, color: "rgba(245,247,250,0.68)" }}>One truthful Profile for your plan, applications, vacancies and interview preparation.</p>
      </div>
      <div style={{ display: "flex", gap: 14 }}>{["Profile", "Report", "Protocol", "Applications"].map((item) => <span key={item} style={{ display: "flex", padding: "11px 15px", borderRadius: 8, background: "#0f1011", color: "rgba(245,247,250,0.7)", fontSize: 17 }}>{item}</span>)}</div>
    </div>,
    size,
  );
}
