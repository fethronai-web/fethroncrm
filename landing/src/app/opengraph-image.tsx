import { ImageResponse } from "next/og";

export const alt = "Fethron CRM: the all-in-one CRM built for schools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded share card (WhatsApp, LinkedIn, X, Slack previews). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(180deg,#dbe8ee 0%,#eef1e6 60%,#fbfaf5 100%)", color: "#1d2419" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "#2E5428", display: "flex", alignItems: "center", justifyContent: "center", color: "#FBFAF5", fontSize: 40, fontWeight: 700 }}>f</div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>Fethron CRM</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>The all-in-one CRM</div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, color: "#2E5428" }}>built for schools.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#464c3f" }}>Admissions · Facebook leads · WhatsApp · Fees · Attendance · Report cards</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, fontWeight: 600 }}>
          <div style={{ padding: "10px 22px", borderRadius: 999, background: "#2E5428", color: "#fff" }}>From ₹1,667/month</div>
          <div style={{ padding: "10px 22px", borderRadius: 999, background: "#fff", color: "#1d2419" }}>14-day free trial</div>
        </div>
      </div>
    ),
    size,
  );
}
