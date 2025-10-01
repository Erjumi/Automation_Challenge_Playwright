const { test } = require('@playwright/test'); // Import Playwright test runner
const { FormPage } = require('../page-objects/FormPage'); // Import custom page object for form interactions
const { readExcel } = require('../utils/excelReader'); // Import Excel reader utility to load test data
require('dotenv').config({ path: 'credentials.env' }); // Load environment variables from credentials.env file

test('TheAutomationTest', async ({ page }) => {
  const email = process.env.email;
  const pass = process.env.password;
  const formPage = new FormPage(page);
  const dataRows = readExcel('./challenge.xlsx');

  await formPage.login(email, pass); // Log in to the automation challenge site

  //////////////////////////
  /* Dynamic page filling */
  //////////////////////////
  for (let rowIndex = 0; rowIndex < dataRows.length; rowIndex++) { // Loop through each Excel row
    const row = dataRows[rowIndex]; // Get current row data

    const fieldMap = { // Map field labels to Excel values
      'EIN': row.employer_identification_number,
      'Company Name': row.company_name,
      'Sector': row.sector,
      'Address': row.company_address,
      'Automation Tool': row.automation_tool,
      'Annual Saving': row.annual_automation_saving,
      'Date': row.date_of_first_project,
    }; 

    const labelOrder = []; // Stores detected label order as found in the page
    const allLabels = Object.keys(fieldMap); // Get all expected labels

    for (const label of allLabels) { 
      const matches = await page.locator(`xpath=//*[normalize-space(text())='${label}']`).all(); // Find matching label on page
      if (matches.length > 0 && !labelOrder.includes(label)) { // If label is found and not already added
        labelOrder.push(label); // Add label to labelOrder
      }
    }

    const positionMap = {}; // Map label positions to label names
    labelOrder.forEach((label, index) => {positionMap[index] = label;}); // Assign label to its index
    const inputLocator = page.locator('input[type="input"]'); // Locate all input fields
    const inputCount = await inputLocator.count(); // Count total input fields

    let labelIndex = 0; // Counter for label position
    let inputLocatorIndex = 0; // Counter for input field position

    while (labelIndex < 7) { // Fill inputs until all 7 labels are processed (Ein, Company Name, Sector, Address, Automation Tool, Annual Saving and Date)
      const input = inputLocator.nth(inputLocatorIndex); // Get input at current index
      if (await input.isVisible()) { // Check if input is visible
        const label = positionMap[labelIndex]; // Get corresponding label
        const value = fieldMap[label]; // Get value from Excel row
        await input.fill(String(value)); // Fill input field
        labelIndex++; // Move to next label
      }
      inputLocatorIndex++; // Move to next input field
    }

    //////////////////////
    /* CAPTCHA handling */
    //////////////////////
    const captchaButton = page.getByRole('button', { name: 'presentation' }); // Locate CAPTCHA by accessible name
    if (await captchaButton.isVisible()) { // Check if CAPTCHA is currently visible
      await captchaButton.click();
    }

    ////////////////
    /*Submit form */
    ////////////////
    await page.getByRole('button', { name: 'Submit' }).click(); 
  }

  await new Promise(() => {}); // Keep browser open indefinitely (manual Ctrl+C to exit)
});