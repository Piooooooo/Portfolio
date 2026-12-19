import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#05070e",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, #1a2440 0%, #080b14 55%, #05070e 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            border: "2px solid rgba(103, 232, 249, 0.35)",
            backgroundColor: "rgba(103, 232, 249, 0.12)",
            borderRadius: "999px",
            padding: "10px 26px",
            fontSize: 22,
            letterSpacing: "4px",
            color: "#a5f3fc",
          }}
        >
          AVAILABLE FOR INTERNSHIPS
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "40px",
            fontSize: 86,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "18px",
            fontSize: 38,
            color: "#67e8f9",
          }}
        >
          {profile.title}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "28px",
            fontSize: 26,
            color: "#94a3b8",
          }}
        >
          {profile.university} · {profile.location}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "56px",
            height: "8px",
            width: "260px",
            borderRadius: "999px",
            backgroundImage: "linear-gradient(to right, #67e8f9, #5eead4)",
          }}
        />
      </div>
    ),
    size,
  );
}
