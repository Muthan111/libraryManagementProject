// import { test,expect} from '@playwright/test';
import { test, expect } from '../fixtures/index.ts';
// test('User can sign in', async ({ page }) => {
//     await page.goto('http://localhost:5173/');
//     await page.getByRole('listitem').filter({ hasText: 'Login' }).click();
//     await page.getByRole('textbox', { name: 'Email' }).click();
//     await page.getByRole('textbox', { name: 'Email' }).fill('muadthaha@gmail.com');
//     await page.getByRole('textbox', { name: 'Password' }).click();
//     await page.getByRole('textbox', { name: 'Password' }).fill('Game@12345');
//     await page.getByRole('button', { name: 'Sign in' }).click();
//     await expect(page.getByRole('heading', { name: 'Welcome to your library.' })).toBeVisible();

// });
test.beforeEach(async ({ page }) => {
  await page.goto('/');   // resolves to http://localhost:5173/
});
test('user can sign in with valid credentials', async ({ loginPage, createdUser, page }) => {
  await loginPage.navigateToLogin();
  await loginPage.signIn(createdUser);
await expect(page.getByRole('heading', { name: 'Welcome to your library.' })).toBeVisible();

//   await expect(page).toHaveURL(/inventory/);
});