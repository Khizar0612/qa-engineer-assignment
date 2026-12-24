const base = require('@playwright/test');
const env = require('../config/env');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  // Gives a test a session that is already logged in.
  loggedIn: async ({ loginPage, page }, use) => {
    await loginPage.goto();
    await loginPage.login(env.username, env.password);
    await base.expect(page).toHaveURL(/inventory\.html/);
    await use();
  },
});

module.exports = { test, expect: base.expect };
