import process from "node:process";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serve, settled } from "./demo.mjs";

const pages = [
  { name: "table", path: "/?game=hearts&players=4&seed=2026&lang=en", ready: '[data-testid="status"]' },
  { name: "builder", path: "/builder.html?lang=en", ready: '#bld-embed [part="code"]' },
  { name: "docs", path: "/docs/index.html", ready: "main h1" },
];

test.use({ colorScheme: "light" });

test.beforeEach(async ({ page, baseURL }) => {
  await page.route("**/*", (route) => route.abort());
  await serve(page, baseURL);
  await page.addInitScript(() => {
    window.toranpuDelay = 0;
  });
});

const tabs = [
  { name: "how to play", path: "/?lang=en#how", ready: '[data-testid="rule-name"]' },
  ...[
    "designs",
    "backs",
    "one-card-panel",
    "hide-panel",
    "piles-panel",
    "table-panel",
    "deck-panel",
    "brand-panel",
  ].map((panel) => ({ name: `cards: ${panel}`, path: `/?lang=en#${panel}`, ready: `#${panel} h2` })),
  { name: "use it", path: "/?lang=en#embed", ready: "#embed-title" },
];

for (const view of [...pages, ...tabs]) {
  test(`${view.name} meets the automated WCAG A and AA checks`, async ({ page }) => {
    await page.goto(view.path);
    await expect(page.locator(view.ready)).not.toBeEmpty();
    if (view.name === "table") await settled(page);
    await page.addStyleTag({
      content: "*, *::before, *::after { transition: none !important; animation: none !important; }",
    });

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const failures = violations.flatMap(({ id, nodes }) =>
      nodes
        // Card ranks, suit pips and the lettering in card drawings are graphical symbols. WCAG 2.5.3
        // allows their spoken names, which the element tests check without exposing concealed faces.
        .filter(
          ({ html }) =>
            id !== "label-content-name-mismatch" ||
            !/^<(?:button\b[^>]*\bdata-card=|toranpu-(?:card|hand)\b)/.test(html),
        )
        .map(({ target }) => ({ id, target })),
    );
    expect(failures).toEqual([]);
  });
}

for (const view of pages) {
  test(`${view.name} matches its screenshot`, async ({ page }, { project }) => {
    test.skip(
      project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "arm64",
      "Screenshots use the pinned Linux arm64 Playwright image in CI",
    );

    await page.goto(view.path);
    await expect(page.locator(view.ready)).not.toBeEmpty();
    if (view.name === "table") await settled(page);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await expect(page).toHaveScreenshot(`${view.name}.png`, { animations: "disabled" });
  });
}
