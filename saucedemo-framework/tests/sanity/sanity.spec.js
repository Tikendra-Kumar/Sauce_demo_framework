const { test, expect, data } = require('../../fixtures/test');

test.describe('Sanity', { tag: '@sanity' }, () => {
  test.beforeEach(async ({ page, loggedIn, inventoryPage }) => {
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('add a product to the cart', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(data.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.cartLink.click();
    await expect(page).toHaveURL(/cart/);
    await expect(cartPage.items).toContainText(data.products.backpack);
  });

  test('logout returns to login page', async ({ inventoryPage, loginPage }) => {
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
