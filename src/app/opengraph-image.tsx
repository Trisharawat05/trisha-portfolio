import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.designation}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                backgroundColor: "#13151C",
                border: "1px solid rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              TR
            </div>
            <span>{SITE_CONFIG.name}</span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "8px",
              backgroundColor: "rgba(59, 130, 246, 0.14)",
              border: "1px solid rgba(59, 130, 246, 0.4)",
              color: "#60A5FA",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Available for Remote Projects
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "22px",
              color: "#60A5FA",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {SITE_CONFIG.designation}
          </div>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: "960px",
            }}
          >
            Turning Ideas Into Digital Products That Work.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A1A1AA",
          }}
        >
          <span>Website Dev &bull; Python &bull; AI/ML &bull; Data Analysis</span>
          <span>trisha-portfolio-nu.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
