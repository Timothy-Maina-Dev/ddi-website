/** Finds photos in public/images, records them for the site, and refreshes docs/PHOTO-LIST.md. */
import fs from "node:fs";
import path from "node:path";
import { imageSlots } from "../content/images.ts";

const dir = "public/images";
const found: Record<string, string> = {};
for (const file of fs.readdirSync(dir, { recursive: true, encoding: "utf8" })) {
  const { name, ext } = path.parse(file);
  if (!/^\.(jpe?g|png|webp|avif)$/i.test(ext)) continue;
  if (name in imageSlots) found[name] = `/images/${file.replaceAll("\\", "/")}`;
  else console.warn(`[images] "${file}" does not match any photo space, see docs/PHOTO-LIST.md`);
}

const sorted = Object.fromEntries(Object.entries(found).sort());
fs.writeFileSync("generated/images.json", JSON.stringify(sorted, null, 2) + "\n");

const pages = [...new Set(Object.values(imageSlots).map((s) => s.page))];
const list = [
  "# Photo list",
  "",
  "Made by `npm run images`. Do not edit by hand.",
  "",
  "Name each photo exactly as shown (jpg, png or webp) and put it in `public/images`. The placeholder is replaced automatically.",
  "Sizes are the ideal width x height in pixels. Larger originals are fine.",
  ...pages.flatMap((page) => [
    "",
    `## ${page}`,
    "",
    "| File name | What it shows | Size | Supplied |",
    "|---|---|---|---|",
    ...Object.entries(imageSlots)
      .filter(([, s]) => s.page === page)
      .map(([id, s]) => `| \`${id}.jpg\` | ${s.brief} | ${s.width} x ${s.height} | ${id in found ? "Yes" : ""} |`),
  ]),
  "",
];
fs.writeFileSync("docs/PHOTO-LIST.md", list.join("\n"));
console.log(`[images] ${Object.keys(found).length} of ${Object.keys(imageSlots).length} photo spaces filled`);
