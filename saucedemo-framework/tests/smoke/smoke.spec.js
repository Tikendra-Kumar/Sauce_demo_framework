const { test, expect } = require('../../fixtures/test');

test.describe('Smoke', { tag: '@smoke' }, () => {
  test('login page loads', async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('valid user can log in and see products', async ({ page, loggedIn, inventoryPage }) => {
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });
});
