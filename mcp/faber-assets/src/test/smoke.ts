import assert from "node:assert/strict";
import { findMissingAlt, minifySvg } from "../index.js";

const min = minifySvg("<svg>  <!-- c -->  <path />  </svg>");
assert.equal(min, "<svg><path /></svg>");
assert.equal(findMissingAlt('<img src="a.png"><img src="b.png" alt="ok">'), 1);
console.log("faber-assets smoke test passed");
