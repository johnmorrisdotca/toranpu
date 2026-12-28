import { expect, test } from "@playwright/test";
import { at, open, pageLink, serve, speak } from "./demo.mjs";

for (const path of ["/", "/builder.html"]) {
  test(`the Docs link follows the selected language on ${path}`, async ({ page }) => {
    await serve(page);
    await page.goto(`http://toranpu.test${path}?lang=ja`);
    const docs = page.locator('header nav > [data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await speak(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await speak(page, "ja");
    await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
    await expect(page).toHaveURL("http://toranpu.test/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  });
}

test("How to play gives each game's rules in short, in both languages, and Cards shows one panel at a time", async ({
  page,
}) => {
  const errors = await open(page, "?game=euchre&lang=en#how");
  const facts = page.locator(`${at("rule-facts")} dd`);
  await expect(page.locator(at("rule-name"))).toHaveText("Euchre");
  await expect(facts).toHaveText(Array(4).fill(/[a-z]/));
  for (const button of await page.locator(`${at("rule-games")} button`).all()) {
    await button.click();
    await expect(page.locator(at("rule-name"))).toHaveText(await button.textContent());
    await expect(facts).toHaveText(Array(4).fill(/[a-z]/));
  }
  await expect(page.locator("footer")).toContainText("drawn for Toranpu");
  await speak(page, "ja");
  await expect(facts).toHaveText(Array(4).fill(/[ぁ-ん]/));
  await page.locator('[data-family-tabs] [role="tab"][href="#cards"]').click();
  const panels = page.locator(".under.one > section");
  await expect(panels.filter({ visible: true })).toHaveCount(1);
  await expect(page.locator("#designs")).toBeVisible();
  await page.locator(at("panel-deck-panel")).click();
  await expect(panels.filter({ visible: true })).toHaveAttribute("id", "deck-panel");
  await page.reload();
  await expect(page.locator("#deck-panel")).toBeVisible();
  await page.locator('[data-family-tabs] [role="tab"][href="#play"]').click();
  await expect(page.locator(at("status"))).toBeVisible();
  expect(errors).toEqual([]);
});
