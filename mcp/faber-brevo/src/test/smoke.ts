import assert from "node:assert/strict";
import { auditEmailTemplate, buildBrevoEmailHtml } from "../index.js";

const clean = buildBrevoEmailHtml({
  brandName: "Faber",
  heading: "Verify your email",
  body: "Confirm your address to finish setting up your workspace.",
  ctaLabel: "Verify email",
  ctaUrl: "https://example.test/verify",
  footerNote: "If you did not request this email, ignore it.",
});
assert.equal(auditEmailTemplate(clean).length, 0);
assert.ok(auditEmailTemplate("<p>Hello 🚀 lorem ipsum</p>").length >= 3);
console.log("faber-brevo smoke test passed");
