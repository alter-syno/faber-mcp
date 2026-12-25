import assert from "node:assert/strict";
import { auditBrandMarks, findMissingAlt, minifySvg } from "../index.js";

const min = minifySvg("<svg>  <!-- c -->  <path />  </svg>");
assert.equal(min, "<svg><path /></svg>");
assert.equal(findMissingAlt('<img src="a.png"><img src="b.png" alt="ok">'), 1);
const brandHits = auditBrandMarks("Login.tsx", '<button><span>G</span> Continue with Google</button>');
assert.equal(brandHits.length, 1);
assert.equal(brandHits[0].brand, "Google");
console.log("faber-assets smoke test passed");
