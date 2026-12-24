class CheckoutPage {
  constructor(page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.prices = page.getByTestId('inventory-item-price');
    this.subtotal = page.getByTestId('subtotal-label');
    this.completeHeader = page.getByTestId('complete-header');
    this.error = page.getByTestId('error');
  }

  async fillCustomer({ firstName, lastName, postalCode }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async itemTotal() {
    const texts = await this.prices.allTextContents();
    return texts.reduce((sum, t) => sum + Number(t.replace('$', '')), 0);
  }

  async finish() {
    await this.finishButton.click();
  }
}
module.exports = { CheckoutPage };
