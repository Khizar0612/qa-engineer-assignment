const { test, expect } = require('../fixtures/test');
const env = require('../config/env');
const data = require('../data/testData.json');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('valid user reaches the products page', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(env.username, env.password);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  const failures = [
    { name: 'locked out user', user: data.lockedUser, password: env.password, message: data.lockedMessage },
    { name: 'wrong password', user: env.username, password: data.invalidPassword, message: data.invalidMessage },
  ];

  for (const c of failures) {
    test(`${c.name} sees an error`, async ({ loginPage }) => {
      await loginPage.login(c.user, c.password);
      await expect(loginPage.error).toContainText(c.message);
    });
  }
});
