const { test, expect } = require('../fixtures/test');
const data = require('../data/testData.json');

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, inventoryPage, cartPage }) => {
    for (const name of data.products) await inventoryPage.addToCart(name);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('completes an order with the correct item total', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer(data.customer);
    await expect(checkoutPage.prices).toHaveCount(data.products.length);
    const total = await checkoutPage.itemTotal();
    await expect(checkoutPage.subtotal).toContainText(`$${total.toFixed(2)}`);
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('requires a postal code', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer({ ...data.customer, postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
