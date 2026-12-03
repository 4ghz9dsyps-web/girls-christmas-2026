import { writeFileSync } from "node:fs";
import QRCode from "qrcode";

const url = process.argv[2];

if (!url || process.argv.length > 3) {
  console.error("Usage: npm run qr -- <url>");
  process.exit(1);
}

let parsed;
try {
  parsed = new URL(url);
} catch {
  console.error("Usage: npm run qr -- <url>");
  console.error("Example: npm run qr -- https://girls-christmas.vercel.app");
  process.exit(1);
}

if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
  console.error("Use an http or https URL.");
  process.exit(1);
}

const out = "girls-christmas-qr.png";
const png = await QRCode.toBuffer(parsed.href, {
  type: "png",
  width: 768,
  margin: 2,
  errorCorrectionLevel: "M",
  color: { dark: "#8e103c", light: "#fbf6ee" },
});

writeFileSync(out, png);
console.log(`Wrote ${out}`);
