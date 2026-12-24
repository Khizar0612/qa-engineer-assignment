const { test, expect } = require('../fixtures/test');
const data = require('../data/testData.json');

test.describe('Cart', () => {
  test.beforeEach(async ({ loggedIn, inventoryPage }) => {
    for (const name of data.products) await inventoryPage.addToCart(name);
  });

  test('shows the added products', async ({ inventoryPage, cartPage }) => {
    await expect(inventoryPage.cartBadge).toHaveText(String(data.products.length));
    await inventoryPage.openCart();
    await expect(cartPage.names).toHaveText(data.products);
  });

  test('removes a product', async ({ inventoryPage, cartPage }) => {
    const [first, ...rest] = data.products;
    await inventoryPage.openCart();
    await cartPage.remove(first);
    await expect(cartPage.names).toHaveText(rest);
    await expect(inventoryPage.cartBadge).toHaveText(String(rest.length));
  });
});
