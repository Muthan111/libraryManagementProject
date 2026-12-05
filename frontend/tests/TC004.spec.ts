import { expect, test } from '@playwright/test';

test('TC004: frontend displays the response returned by the backend', async ({
  page,
  request,
}) => {
  const backendResponse = await request.get('http://localhost:3000');
  expect(backendResponse.status()).toBe(200);

  const backendMessage = await backendResponse.text();
  expect(backendMessage.length).toBeGreaterThan(0);

  await page.goto('http://localhost:5173/');
  await expect(page.getByText(backendMessage, { exact: true })).toBeVisible();
});
