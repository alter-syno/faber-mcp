import assert from "node:assert/strict";
import { classifyAssets } from "../index.js";

const res = classifyAssets(["hero.webp", "logo.svg", "report.pdf", "clip.mp4", "index.ts"]);
assert.deepEqual(res.images, ["hero.webp", "logo.svg"]);
assert.deepEqual(res.otherAssets, ["report.pdf", "clip.mp4"]);
console.log("faber-cloudinary smoke test passed");
