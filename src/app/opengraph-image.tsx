import { ImageResponse } from "next/og";

import { event } from "@/config/event";

export const alt = "GIRLS CHRISTMAS — a merry little girls night, December 12 at 4:00 P.M.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4c6d6",
        }}
      >
        <div
          style={{
            width: "1080px",
            height: "540px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#fbf6ee",
            border: "12px solid #e2186a",
            color: "#9d1240",
          }}
        >
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 8 }}>{event.title}</div>
          <div style={{ display: "flex", fontSize: 64, letterSpacing: 4, marginTop: 18 }}>
            {event.poster.kicker}
          </div>
          <div style={{ display: "flex", fontSize: 72, color: "#e2186a", marginTop: 8 }}>
            {event.poster.script}
          </div>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, marginTop: 28, color: "#c4123a" }}>
            {event.poster.tagline}
          </div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 22 }}>
            {`${event.poster.shortDate}  ·  ${event.poster.shortTime}`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
