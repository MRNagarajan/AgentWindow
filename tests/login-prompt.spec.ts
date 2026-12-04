import { test } from "@playwright/test";
import { LoginPromptPage } from "../pages/LoginPromptPage";

test("login prompt page", async ({ page }) => {
  const loginPromptPage = new LoginPromptPage(page);

  await loginPromptPage.goto();
  await loginPromptPage.expectLoaded();

  
});
