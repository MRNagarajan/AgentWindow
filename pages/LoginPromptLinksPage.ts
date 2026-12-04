import { Locator, Page } from "@playwright/test";

export class LoginPromptLinksPage {
  readonly links: Locator;

  constructor(private readonly page: Page) {
    this.links = page.locator("a");
  }

  async goto(): Promise<void> {
    await this.page.goto("/pages/login-prompt");
  }

  async getHrefs(): Promise<Array<string | null>> {
    return this.links.evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")),
    );
  }
}
