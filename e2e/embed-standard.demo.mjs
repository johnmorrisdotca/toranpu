import { expect, test } from "@playwright/test";
import { serve, speak } from "./demo.mjs";

test("the shared builder previews a hand, card and pile and writes host formats", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await serve(page);
  await page.goto("http://toranpu.test/builder.html?lang=en");
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  const panel = page.locator("kazoku-embed-panel#bld-embed");
  const code = panel.locator('[part="code"]');
  const tabs = panel.getByRole("tab");
  const formats = [
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ];
  const options = page.locator("#bld-groups [data-option]");
  await expect(page.locator("#bld-makers button")).toHaveText(["A hand", "One card", "A pile"]);
  await expect(tabs).toHaveText(formats);
  await expect(options).toHaveCount(19);
  await expect(page.locator('[data-option="size"] button')).toHaveText(["small", "medium", "large"]);
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('[slot="actions"]')).toHaveText(["Copy a link to these cards", "Start again"]);
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?cards=AS\+KH\+10D/);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="note"]')).toContainText("Only choices that differ from the defaults");
  await expect(panel.locator('[part="credits"]')).toContainText("MIT licence");
  await expect(page.locator("#bld-stage toranpu-hand")).toHaveAttribute("cards", "AS KH 10D");
  await expect(code).toContainText("toranpu-hand");
  await expect(code).not.toContainText("size=");
  await page.locator('[data-maker="card"]').click();
  await expect(page.locator("#bld-stage toranpu-card")).toBeVisible();
  await expect(options).toHaveCount(14);
  await expect(tabs).toHaveText([...formats, "Image"]);
  await panel.getByRole("tab", { name: "Image" }).click();
  await expect(code).toContainText("/cards/plain/AS.svg");
  await page.locator('[data-maker="pile"]').click();
  await expect(page.locator("#bld-stage toranpu-pile")).toBeVisible();
  await expect(options).toHaveCount(15);
  await expect(tabs).toHaveText(formats);
  for (const format of ["iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await panel.locator(`[data-kind="${format}"]`).click();
    await expect(code).not.toHaveText("");
  }
  await expect(code).toContainText("/embed/pile/");
  await speak(page, "ja");
  await expect(page.locator("#bld-maker-says")).toContainText("山札や捨て札の山");
  await expect(tabs.first()).toHaveText("カスタム要素");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("MIT ライセンス");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("reflected attributes preserve card methods and structured hand getters", async ({ page }) => {
  await serve(page);
  await page.goto("http://toranpu.test/embed/?cards=AS%20KH%2010D");
  await expect(page.locator("toranpu-hand")).toBeVisible();
  const value = await page.locator("toranpu-hand").evaluate((element) => {
    element.size = "large";
    element.width = 80;
    element.theme = "dark";
    element.label = "Example hand";
    element.faceDown = "off";
    element.marked = ["AS"];
    return {
      cards: element.cards,
      width: element.getAttribute("width"),
      label: element.getAttribute("aria-label"),
      theme: element.style.colorScheme,
      hidden: element.getAttribute("face-down"),
      marked: element.getAttribute("marked"),
      hide: typeof element.hide,
      mark: typeof element.mark,
    };
  });
  expect(value).toMatchObject({
    cards: ["AS", "KH", "TD"],
    width: "80",
    label: "Example hand",
    theme: "dark",
    hidden: "off",
    marked: "AS",
    hide: "function",
    mark: "function",
  });
});

test("canonical iframe inputs stay text, validate choices and do not scroll", async ({ page }) => {
  await serve(page);
  const label = '<img src=x onerror="bad">';
  await page.goto(
    `http://toranpu.test/embed/?cards=AS%20KH%2010D&size=small&theme=dark&label=${encodeURIComponent(label)}`,
  );
  const hand = page.locator("toranpu-hand");
  await expect(hand).toHaveAttribute("aria-label", label);
  expect(await page.locator("img").count()).toBe(0);
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= window.innerWidth &&
        document.documentElement.scrollHeight <= window.innerHeight,
    ),
  ).toBe(true);
  await page.goto("http://toranpu.test/embed/card/?card=not-a-card&width=Infinity");
  await expect(page.getByRole("status")).toHaveText(/valid card ids/);
});

test("the hand iframe forwards the same native JSON-safe event detail", async ({ page }) => {
  await serve(page);
  await page.route("http://host.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<script>window.messages=[];addEventListener("message",event=>{if(event.origin==="http://toranpu.test")messages.push(event.data);});</script><iframe src="http://toranpu.test/embed/?cards=AS%20KH&closed=1&reveal=1"></iframe>',
    }),
  );
  await page.goto("http://host.test/");
  const child = page.frameLocator("iframe");
  await child.locator("toranpu-hand").click();
  await expect
    .poll(() => page.evaluate(() => window.messages.some((message) => message.type === "toranpu-hand")))
    .toBe(true);
  const message = await page.evaluate(() => window.messages.find((made) => made.type === "toranpu-hand"));
  expect(message.detail).toMatchObject({ faceDown: false, scrunched: false });
  expect(JSON.parse(JSON.stringify(message))).toEqual(message);
});
