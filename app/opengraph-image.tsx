import { ImageResponse } from "next/og";

export const alt = "Shreya Sinha — Product builder. Open to Associate Product Manager roles.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const rows = [
  ["SubSense", "Live"],
  ["PM Prep Quest", "Live"],
  ["Vibeshelf", "Live"],
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 64,
          background: "linear-gradient(135deg, #0d2a55 0%, #050b18 55%, #0a1c3a 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#EEF6FF" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#7CC4FF" }} />
          Open to Associate Product Manager roles
        </div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 800, color: "#EEF6FF", marginTop: 18, letterSpacing: -3 }}>
          Shreya <span style={{ color: "#7CC4FF", marginLeft: 28 }}>Sinha</span>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#A9BDD6", marginTop: 8, maxWidth: 1000 }}>
          Product builder who thinks like an engineer and starts with the customer.
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            background: "rgba(12, 26, 48, 0.9)",
            border: "1px solid #1C3354",
            borderRadius: 20,
            padding: "16px 28px",
          }}
        >
          {rows.map(([p, s]) => (
            <div key={p} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", fontSize: 28, color: "#EEF6FF" }}>
              <span style={{ fontWeight: 700 }}>{p}</span>
              <span style={{ background: "#7CC4FF", color: "#041024", padding: "2px 14px", borderRadius: 20, fontSize: 22 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
