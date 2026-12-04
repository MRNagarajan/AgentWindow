import { expect, Locator, Page } from "@playwright/test";

export class LoginPromptPage {
  readonly heading: Locator;
  readonly loginPromptDescription: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", {
      name: "Login prompt",
      level: 1,
    });
    this.loginPromptDescription = page.getByText(
      "This is a page where the login prompt app will always show after 3 seconds",
      { exact: false },
    );
  }

  async goto(): Promise<void> {
    await this.page.goto("/pages/login-prompt");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/pages\/login-prompt$/);
    await expect(this.heading).toBeVisible();
    await expect(this.loginPromptDescription).toBeVisible();
  }
}
