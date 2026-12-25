const { test, expect } = require('../fixtures/test');

test.describe('Products', () => {
  test.beforeEach(async ({ loggedIn }) => {});

  test('sorts by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
  
});
