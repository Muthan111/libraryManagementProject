// import { test,expect} from '@playwright/test';
import { test, expect } from '../fixtures/index.ts';
// test.beforeEach(async ({ page }) => {
//         await page.goto('http://localhost:5173/');
//     await page.getByRole('listitem').filter({ hasText: 'Login' }).click();
//     await page.getByRole('textbox', { name: 'Email' }).click();
//     await page.getByRole('textbox', { name: 'Email' }).fill('muadthaha@gmail.com');
//     await page.getByRole('textbox', { name: 'Password' }).click();
//     await page.getByRole('textbox', { name: 'Password' }).fill('Game@12345');
//     await page.getByRole('button', { name: 'Sign in' }).click();
//     await expect(page.getByRole('heading', { name: 'Welcome to your library.' })).toBeVisible();
//     })
// test('Admin Can Add books', async ({ page }) => {
    
//   await page.getByRole('link', { name: 'Admin' }).click();
//   await page.getByRole('button', { name: 'Add Book' }).click();
//   await page.getByRole('textbox', { name: 'Name' }).click();
//   await page.getByRole('textbox', { name: 'Name' }).fill('cc');
//   await page.getByRole('textbox', { name: 'Author' }).click();
//   await page.getByRole('textbox', { name: 'Author' }).fill('ee');
//   await page.locator('div').filter({ hasText: /^ISBN$/ }).click();
//   await page.getByRole('textbox', { name: 'ISBN' }).click();
//   await page.getByRole('textbox', { name: 'ISBN' }).fill('2222222222');
//   await page.getByRole('button', { name: 'Save' }).click();
// })
test.beforeEach(async ({ loginPage,userCredentials,page }) => {
  await page.goto('/'); 
  await loginPage.navigateToLogin();
  const cred = userCredentials
  await loginPage.signInWithCredentials(cred.email, cred.password);
  await expect(page.getByRole('heading', { name: 'Welcome to your library.' })).toBeVisible();

  
    // resolves to http://localhost:5173/
})
test('Admin Can Add books', async ({AdminPage }) => {
    await AdminPage.navigateToAdmin();
    const addbook = await AdminPage.navigateToAddBookPage();
    await addbook.addBook({
      name: 'cc',
      author: "jh",
      isbn: "2222222222"

    })




  })



