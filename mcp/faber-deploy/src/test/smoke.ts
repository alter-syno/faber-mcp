import assert from "node:assert/strict";
import { classifyDeployTarget } from "../index.js";

assert.equal(classifyDeployTarget(["next.config.ts"]).platform, "vercel");
assert.equal(classifyDeployTarget(["index.html"]).platform, "netlify");
assert.equal(classifyDeployTarget(["package.json"], '{"dependencies":{"express":"^5.0.0"}}').needsDocker, false);
assert.equal(classifyDeployTarget(["package.json"], '{"dependencies":{"express":"^5.0.0"}}').platform, "render");
assert.equal(classifyDeployTarget(["artisan", "composer.json"]).needsDocker, true);
assert.equal(classifyDeployTarget(["artisan", "composer.json"]).platform, "render");
console.log("faber-deploy smoke test passed");
