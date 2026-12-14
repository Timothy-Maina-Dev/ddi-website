/** Rebuilds public/brand, app icons and the share image from the client's PNGs in Logos/. */
import fs from "node:fs";
import sharp from "sharp";

const CREAM = "#F2EDE2";
const GREEN = "#173E36";
const onLight = "Logos/DDI Cultural Emblem and Wordmark.png";
const onDark = "Logos/Deep Democracy Institute Logo1.png";
const emblem = "Logos/Tribal Red Crest Emblem.png";

const trimmed = (f) => sharp(f).trim({ threshold: 40 }).png().toBuffer();

await sharp(await trimmed(onLight)).resize({ width: 800 }).png({ palette: true }).toFile("public/brand/ddi-logo.png");
await sharp(await trimmed(onDark)).resize({ width: 800 }).png({ palette: true }).toFile("public/brand/ddi-logo-reversed.png");
const mark = await trimmed(emblem);

async function icon(size, pad, background) {
  const inner = Math.round(size * (1 - pad * 2));
  const logo = await sharp(mark).resize(inner, inner, { fit: "contain", background: "#0000" }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: background ?? "#0000" } })
    .composite([{ input: logo }]).png().toBuffer();
}

fs.writeFileSync("app/icon.png", await icon(512, 0.02));
fs.writeFileSync("app/apple-icon.png", await icon(180, 0.13, CREAM));
fs.writeFileSync("public/icons/icon-192.png", await icon(192, 0.04));
fs.writeFileSync("public/icons/icon-512.png", await icon(512, 0.04));
fs.writeFileSync("public/icons/icon-maskable-512.png", await icon(512, 0.2, CREAM));

// favicon.ico: an ICO container holding PNGs
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => icon(s, 0)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const at = 6 + i * 16;
  head.writeUInt8(s, at);
  head.writeUInt8(s, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(pngs[i].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
fs.writeFileSync("app/favicon.ico", Buffer.concat([head, ...pngs]));

// Share card, 1200 x 630, key content kept in the centre because WhatsApp crops it square
const card = await sharp(await trimmed(onDark)).resize({ width: 560 }).png().toBuffer();
const { height } = await sharp(card).metadata();
const slogan = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect y="606" width="1200" height="24" fill="#C69B55"/>
  <text x="600" y="455" text-anchor="middle" font-family="Segoe UI, Arial" font-weight="600" font-size="46" fill="${CREAM}">Every Voice Matters.</text></svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: GREEN } })
  .composite([{ input: card, left: 320, top: Math.round(250 - height / 2) }, { input: slogan }])
  .png().toFile("app/opengraph-image.png");
