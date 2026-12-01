import { test,expect} from '@playwright/test';
test('Page Loads Successfully', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(
  page.getByRole('heading', { name: 'Welcome to your library.' })
).toBeVisible();

await expect(
  page.getByRole('navigation', { name: 'Primary' })
    .getByText('Library Management System')
).toBeVisible();
  // Expect a title "to contain" a substring.
  // await expect(page).toHaveTitle(/Playwright/);
});