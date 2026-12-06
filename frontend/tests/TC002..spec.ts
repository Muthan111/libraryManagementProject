// import { test,expect} from '@playwright/test';
// test('User can create an account', async ({ page }) => {
//     await page.goto('http://localhost:5173/');
//     await page.getByRole('textbox', { name: 'Full name' }).click();
//     await page.getByRole('textbox', { name: 'Full name' }).fill('Muthan3');
//     await page.getByRole('textbox', { name: 'Email' }).click();
//     await page.getByRole('textbox', { name: 'Email' }).fill('work3@gmail.com');
//     await page.getByRole('textbox', { name: 'Password' }).click();
//     await page.getByRole('textbox', { name: 'Password' }).fill('GAME@12345');
//     await page.getByRole('checkbox', { name: 'Are you an admin?' }).check();
//     await page.getByRole('button', { name: 'Create account' }).click();
//     await expect(await page.getByText('Your account has been created')).toBeVisible();
// });
import { test, expect } from '../fixtures/index.ts';
test.beforeEach(async ({ page }) => {
  await page.goto('/');   // resolves to http://localhost:5173/
});
test('user can create an account', async ({ Homepage, createNewWebsiteUser, page }) => {
  await Homepage.navigateToHome();
  await Homepage.signUp(createNewWebsiteUser);
  await expect(page.getByText('Your account has been created')).toBeVisible();
})