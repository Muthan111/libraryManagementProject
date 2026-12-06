import { test,expect} from '@playwright/test';
test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:5173/');
    await page.getByRole('listitem').filter({ hasText: 'Login' }).click();
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('muadthaha@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Game@12345');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('heading', { name: 'Welcome to your library.' })).toBeVisible();
    })
test('Admin Can Edit books', async ({ page }) => {
    await page.getByRole('link', { name: 'Admin' }).click();
    const bookRow = page
    .getByRole('row')
    .filter({ has: page.getByRole('cell', { name: 'aa', exact: true }) });
    await expect(bookRow).toHaveCount(1);
  await expect(bookRow.getByRole('button', { name: 'Edit' })).toBeVisible();
  await expect(bookRow.getByRole('button', { name: 'Delete' })).toBeVisible();
  await bookRow.getByRole('button', { name: 'Edit' }).click();
  // await expect(page).toHaveURL(/\/admin\/edit\/\d+$/);
  await page.getByRole('textbox', { name: 'Author' }).fill('zhhhhh');
  await page.getByRole('textbox', { name: 'ISBN' }).fill('333333333333');
  await page.getByRole('button', { name: 'Save' }).click();
})
