import { expect, test } from "@playwright/test";

test("Login test demo", async ({ page }) => {
  await page.goto("https://dev-web.groupkart.store/en");

  await page.getByRole("button", { name: "Authentication" }).click();

  const signInDialog = page.getByRole("dialog");
  await expect(signInDialog).toBeVisible();

  await signInDialog.getByRole("textbox", { name: "Mobile number" }).fill("9566874184");
  await signInDialog.getByRole("textbox", { name: "Password" }).fill("123456");
  await signInDialog.getByRole("button", { name: "Sign In" }).click();

  await expect(signInDialog).toBeVisible();
});
