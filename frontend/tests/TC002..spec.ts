import { test, expect } from '../fixtures/index.ts';
test.beforeEach(async ({ page }) => {
  await page.goto('/');   // resolves to http://localhost:5173/
});
test('user can create an account', async ({ Homepage, createNewWebsiteUser, page }) => {
  await Homepage.navigateToHome();
  await Homepage.signUp(createNewWebsiteUser);
  await expect(page.getByText('Your account has been created')).toBeVisible();
})