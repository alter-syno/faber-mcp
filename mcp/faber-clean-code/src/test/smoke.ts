import assert from "node:assert/strict";
import { formatCodeClean, scanCodeCleanliness } from "../index.js";

const messy = "import a from 'a';\nimport a from 'a';\n\n\n\tconst x = 1;  \n// redundant\n";
const scan = scanCodeCleanliness(messy);
assert.equal(scan.duplicateImports.length, 1);
assert.equal(scan.trailingWhitespaceLines, 1);
assert.equal(scan.tabIndentLines, 1);
assert.equal(scan.singleLineComments, 1);
const clean = formatCodeClean(messy, true);
assert.equal(clean, "import a from 'a';\n\n  const x = 1;\n");
console.log("faber-clean-code smoke test passed");
