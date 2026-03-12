const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

(async function loginTest() {
    // Set up Chrome options
    let options = new chrome.Options();
    // options.addArguments('--headless'); // Disabling headless mode so you can see the browser open

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        console.log('--- Starting Selenium Login Test ---');
        const baseUrl = 'http://localhost:3000';

        // 1. Load the Home Page
        console.log(`Navigating to ${baseUrl}...`);
        await driver.get(baseUrl);

        // 2. Wait for Hero Title
        await driver.wait(until.elementLocated(By.className('hero-title')), 10000);
        let title = await driver.findElement(By.className('hero-title')).getText();
        console.log(`Found Hero Title: "${title}"`);

        // 3. Navigate to Login Page
        console.log('Clicking on Login link...');
        let loginLink = await driver.wait(until.elementLocated(By.linkText('Login')), 10000);
        await loginLink.click();

        // 4. Verify Login Page Loaded
        await driver.wait(until.elementLocated(By.tagName('h2')), 10000);
        let loginHeader = await driver.findElement(By.tagName('h2')).getText();
        console.log(`Navigated to: ${loginHeader}`);

        // 5. Fill out Login Form
        console.log('Entering credentials...');
        await driver.findElement(By.name('email')).sendKeys('test@example.com');
        await driver.findElement(By.name('password')).sendKeys('password123');

        // 6. Submit the form
        console.log('Submitting login form...');
        await driver.findElement(By.css('button[type="submit"]')).click();

        // 7. Check for SweetAlert (Successful or Failed)
        // Since we don't have a real backend running in this simple example yet, 
        // we just verify the interaction.
        console.log('Waiting for login response (SweetAlert)...');
        await driver.wait(until.elementLocated(By.className('swal2-popup')), 10000);
        let swalTitle = await driver.findElement(By.className('swal2-title')).getText();
        console.log(`Login Alert Title: "${swalTitle}"`);

        console.log('--- Test Completed Successfully ---');

    } catch (error) {
        console.error('Test Failed:', error);
    } finally {
        // Close the browser
        await driver.quit();
    }
})();
