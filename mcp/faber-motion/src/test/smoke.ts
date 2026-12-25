import assert from "node:assert/strict";
import { inspectMotionSupport } from "../index.js";

assert.equal(inspectMotionSupport("<div>Hello</div>").needsMotion, true);
assert.equal(inspectMotionSupport("<motion.div animate={{ opacity: 1 }} />").hasFramerMotion, true);
assert.equal(inspectMotionSupport("gsap.to('.box', { x: 100 })").hasGsap, true);
assert.equal(inspectMotionSupport("new THREE.WebGLRenderer()").hasThreeJs, true);
console.log("faber-motion smoke test passed");
