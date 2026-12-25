import { expect, test } from "@playwright/test";

test.describe("Faber MCP Library", () => {
  test("renders hero, filters skills, and opens Download All Skills modal", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Faber MCP Library" })).toBeVisible();

    const search = page.getByLabel("Search skills or MCP servers");
    await search.fill("qa-design");
    await expect(page.getByText("/faber-qa-design")).toBeVisible();

    await page.getByRole("button", { name: "Download All Skills" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByText("Terminal Install")).toBeVisible();
    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("toggles between dark and light themes", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const initial = await html.getAttribute("data-theme");
    await page.getByRole("button", { name: "Toggle theme" }).click();
    const next = await html.getAttribute("data-theme");
    expect(next).not.toBe(initial);
  });
});
