// One-off asset prep: gallery5.png is a small photo on a large transparent canvas
// with a drop shadow. This writes gallery5-cropped.png containing only the opaque
// photo, so it can fill frames edge to edge. The original file is left untouched.
// Run with: node scripts/crop-assets.mjs
import sharp from "sharp";

const SOURCE = "src/assets/gallery5.png";
const TARGET = "src/assets/gallery5-cropped.png";

const { data, info } = await sharp(SOURCE).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const opaque = (x, y) => data[(y * width + x) * channels + 3] > 245;

const columnShare = (x) => {
  let n = 0;
  for (let y = 0; y < height; y++) if (opaque(x, y)) n++;
  return n / height;
};
const rowShare = (y) => {
  let n = 0;
  for (let x = 0; x < width; x++) if (opaque(x, y)) n++;
  return n / width;
};

let left = 0;
while (left < width && columnShare(left) < 0.3) left++;
let right = width - 1;
while (right > left && columnShare(right) < 0.3) right--;
let top = 0;
while (top < height && rowShare(top) < 0.3) top++;
let bottom = height - 1;
while (bottom > top && rowShare(bottom) < 0.3) bottom--;

// Trim a couple of pixels so no soft edge survives.
const inset = 2;
const region = { left: left + inset, top: top + inset, width: right - left + 1 - inset * 2, height: bottom - top + 1 - inset * 2 };

await sharp(SOURCE).extract(region).flatten({ background: "#ffffff" }).png().toFile(TARGET);
console.log(`Wrote ${TARGET}`, region);
