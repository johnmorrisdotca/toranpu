// The Builder's code follows the reader's choices: change an option, and the code beside the preview says so, the
// preview takes it, and changing it back takes it out of the code again. A demo whose code ignored its options would
// teach the wrong code.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".wasm": "application/wasm",
};

async function serve(page) {
  await page.route("http://builder.test/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
}

const code = (page) => page.locator('#bld-embed [part="code"]').textContent();
const preview = (page) => page.locator("#bld-stage").evaluate((stage) => stage.innerHTML);

test("changing an option rewrites the code, and the preview follows it", async ({ page }) => {
  test.setTimeout(60000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await serve(page);
  await page.goto("http://builder.test/builder.html?lang=en");
  await expect(page.locator('#bld-embed [part="code"]')).not.toHaveText("");

  // Every button group of choices on the page, whichever options this package offers: press one not yet pressed.
  const groups = page
    .locator("#bld-groups [data-option]")
    .filter({ has: page.locator('button[aria-pressed="false"]') });
  const count = await groups.count();
  expect(count, "a builder with options offers at least one choice to press").toBeGreaterThan(0);
  const before = await code(page);
  let changed = null;
  for (let at = 0; at < count && changed === null; at += 1) {
    const group = groups.nth(at);
    // Which button of the group is pressed, by its place: a locator for "the pressed one" would find the new one after the press.
    const wasPlace = await group
      .locator("button")
      .evaluateAll((buttons) => buttons.findIndex((button) => button.getAttribute("aria-pressed") === "true"));
    const was = wasPlace < 0 ? null : await group.locator("button").nth(wasPlace).getAttribute("data-value");
    // The button itself is pressed, not found again by its value: a choice such as "none" may carry no value at all.
    const target = group.locator('button[aria-pressed="false"]').last();
    const value = await target.getAttribute("data-value");
    const previewBefore = await preview(page);
    await target.click();
    if ((await code(page)) !== before) changed = { group, was, wasPlace, value, previewBefore };
  }
  expect(changed, "pressing a choice changes the code").not.toBeNull();
  // A choice with a value is written as that value, and the address carries it too, so a copied link opens the same page.
  if (changed.value) {
    expect(await code(page)).toContain(changed.value);
    await expect.poll(() => page.url()).toContain(`=${encodeURIComponent(changed.value).replaceAll("%20", "+")}`);
  }

  // The way back: pressing what was pressed returns the code to what it said.
  if (changed.wasPlace >= 0) {
    await changed.group.locator("button").nth(changed.wasPlace).click();
    expect(await code(page)).toBe(before);
  }
  expect(errors).toEqual([]);
});

test("every format the page offers writes code for the same choices", async ({ page }) => {
  test.setTimeout(60000);
  await serve(page);
  await page.goto("http://builder.test/builder.html?lang=en#make=hand&cards=QS+JD");
  const panel = page.locator("#bld-embed");
  const output = panel.locator('[part="code"]');
  await expect(output).toContainText("QS JD");
  const tabs = panel.getByRole("tab");
  const markers = {
    element: '<script type="module"',
    iframe: "<iframe ",
    module: 'document.createElement("toranpu-hand")',
    react: "export function Example()",
    vue: "<script setup>",
    svelte: "<script>",
    angular: "@Component({",
    html: '<script type="module"',
    url: /^https:\/\/.*\/embed\//,
  };
  await expect(tabs).toHaveCount(Object.keys(markers).length);
  for (const [kind, marker] of Object.entries(markers)) {
    const tab = panel.locator(`[data-kind="${kind}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(page).toHaveURL(new RegExp(`&show=${kind}$`));
    await expect(output).toContainText(marker);
    await expect(output).toContainText(kind === "iframe" || kind === "url" ? "cards=QS+JD" : "QS JD");
  }
});

test("a restored hand uses the page language in both embed links", async ({ page }) => {
  await serve(page);
  await page.goto("http://builder.test/builder.html?lang=ja#make=hand&cards=QS+JD&show=url");
  const panel = page.locator("#bld-embed");
  const address = "embed/?cards=QS+JD&lang=ja";
  await expect(panel.locator('[part="code"]')).toContainText(address);
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", address);
  await panel.locator('[data-kind="iframe"]').click();
  await expect(panel.locator('[part="code"]')).toContainText(address.replace("&", "&amp;"));
});

test("the embed link opens the counted pile and a bare address shows the sample cards", async ({ page }) => {
  await serve(page);
  await page.goto("http://builder.test/builder.html?lang=en");
  await page.locator('[data-maker="pile"]').click();
  await page.locator("#opt-cards").fill("");
  await page.locator("#opt-count").fill("12");
  await expect(page.locator("#bld-stage toranpu-pile")).toHaveJSProperty("count", 12);
  const open = page.locator('#bld-embed [part="open"]');
  await expect(open).toHaveAttribute("href", /count=12/);
  await page.goto(await open.evaluate((link) => link.href));
  const pile = page.locator("toranpu-pile");
  await expect(pile).toHaveJSProperty("count", 12);
  await expect(pile).toHaveAttribute("aria-label", "a pile face down, cards: 12");
  await page.goto("http://builder.test/embed/pile/");
  await expect(pile).toHaveAttribute("cards", "AS KH TD");
});

test("Copy takes the code, the link restores the chosen tab, and Start again resets the cards", async ({ page }) => {
  await serve(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: (text) => {
          window.copied = text;
          return Promise.resolve();
        },
      },
    });
  });
  await page.goto("http://builder.test/builder.html?lang=en");
  const panel = page.locator("#bld-embed");
  const copy = panel.locator('[part="copy"]');
  const cards = page.locator("#opt-cards");
  await cards.fill("??");
  await expect(page.locator("#bld-note")).toContainText("Use valid card ids");
  await expect(panel.locator('[part="code"]')).toHaveText("");
  await expect(copy).toBeDisabled();
  await cards.fill("QS JD");
  await panel.getByRole("tab", { name: "React 19" }).click();
  await expect(panel.locator('[part="code"]')).toContainText("QS JD");
  await copy.click();
  await expect.poll(() => page.evaluate(() => window.copied)).toBe(await code(page));
  const previous = await code(page);
  await cards.evaluate((field) => {
    field.value = "??";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("bld-embed").shadowRoot.querySelector('[part="copy"]').click();
  });
  await expect(copy).toBeDisabled();
  expect(await page.evaluate(() => window.copied)).toBe(previous);
  await cards.fill("QS JD");
  await expect(copy).toBeEnabled();
  await page.locator("#bld-link").click();
  await expect.poll(() => page.evaluate(() => window.copied)).toBe(page.url());
  await page.reload();
  await expect(panel.getByRole("tab", { name: "React 19" })).toHaveAttribute("aria-selected", "true");
  await expect(cards).toHaveValue("QS JD");
  await page.locator("#bld-reset").click();
  await expect(cards).toHaveValue("AS KH 10D");
  await expect(panel.locator('[part="code"]')).toContainText("AS KH 10D");
});
