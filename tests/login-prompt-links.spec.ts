import { expect, test } from "@playwright/test";
import { LoginPromptLinksPage } from "../pages/LoginPromptLinksPage";

test("all login prompt page links have valid destinations", async ({ page }) => {
  const linksPage = new LoginPromptLinksPage(page);
  await linksPage.goto();

  const hrefs = await linksPage.getHrefs();
  expect(hrefs.length, "The page should contain links to validate").toBeGreaterThan(0);

  for (const [index, href] of hrefs.entries()) {
    expect(href, `Link ${index + 1} is missing an href`).toBeTruthy();
    if (!href) {
      continue;
    
    }

    const destination = new URL(href, page.url());
    expect(
      ["http:", "https:"],
      `Link ${index + 1} has an unsupported destination: ${href}`,
    ).toContain(destination.protocol);
  }

  await linksPage.links.evaluateAll((anchors) => {
    for (const anchor of anchors) {
      anchor.style.backgroundColor = "#d4edda";
      anchor.style.outline = "2px solid #28a745";
    }
  });
});
