class FormPage {
  constructor(page) {
    this.page = page;
  }

  async login(username, password) {
    await this.page.goto('https://www.theautomationchallenge.com/', { waitUntil: 'domcontentloaded' });
    await this.page.getByRole('button', { name: /Start/i }).click(); // Wait for the page to load, and the "Sart" button to appear and click it
    await this.page.locator('button[tabindex="24"]').click(); // Wait for the popup and the and click the "OR LOGIN" button
    await this.page.locator('input[tabindex="25"]').fill(username); // Wait for the input field for the email and fill it
    await this.page.locator('input[tabindex="26"]').fill(password); // Fill the password field
    await this.page.locator('button[tabindex="28"]').click(); //Click the "LOG IN" button
    await this.page.getByRole('button', { name: /Start/i }).click(); //Start the challenge!!
  }
}
module.exports = { FormPage };