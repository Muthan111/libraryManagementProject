import { test,expect} from '@playwright/test';
import { AdminPage } from '../pages/Admin.page';
import { EditBookPage } from '../pages/EditBook.page';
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
    const adminPage = new AdminPage(page);
    const editBookPage = new EditBookPage(page);
    await page.getByRole('link', { name: 'Admin' }).click();
    const bookRow = adminPage.bookRow('aa');
    await expect(bookRow).toHaveCount(1);
  await expect(adminPage.editBookButton('aa')).toBeVisible();
  await expect(adminPage.deleteBookButton('aa')).toBeVisible();
  await adminPage.navigateToEditBookPage('aa');
  // await expect(page).toHaveURL(/\/admin\/edit\/\d+$/);
  await editBookPage.editBook({
    author: 'zhhhhh',
    isbn: '333333333333',
  });
  await editBookPage.saveBook();
})

test('Admin Can Locate Users', async ({ page }) => {
    const adminPage = new AdminPage(page);
    await page.getByRole('link', { name: 'Admin' }).click();

    const email = 'muadthaha@gmail.com';
    await expect(adminPage.userRow(email)).toHaveCount(1);
    await expect(adminPage.userRole(email)).toHaveText('admin');
    await expect(adminPage.editUserButton(email)).toBeVisible();
    await expect(adminPage.deleteUserButton(email)).toBeVisible();
})
