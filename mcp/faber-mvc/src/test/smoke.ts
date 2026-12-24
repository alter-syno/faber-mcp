import assert from "node:assert/strict";
import { isPascalCase, toPascalCase } from "../index.js";

assert.equal(isPascalCase("UserController.ts"), true);
assert.equal(isPascalCase("user_controller.ts"), false);
assert.equal(toPascalCase("user-controller.ts"), "UserController.ts");
console.log("faber-mvc smoke test passed");
