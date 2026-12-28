class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.error = page.locator('[data-test="error"]');
  }

  async fillDetails(customer = {}) {
    const firstName = customer.firstName ?? customer.first_name ?? '';
    const lastName = customer.lastName ?? customer.last_name ?? '';
    const postalCode = customer.postalCode ?? customer.zipCode ?? customer.zip ?? '';

    await this.firstNameInput.fill(String(firstName));
    await this.lastNameInput.fill(String(lastName));
    await this.postalCodeInput.fill(String(postalCode));
    await this.continueButton.click();
  }
}

module.exports = { CheckoutPage };
