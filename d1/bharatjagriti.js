
const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    const page = await browser.newPage();

    // Open login page
    await page.goto('https://www.bharatjagriti.com/login');

    // Enter mobile number
    await page.getByPlaceholder('Enter your mobile number')
        .fill('7618306979');

    // Click next arrow
    await page.locator('button').last().click();

    // Enter password
    await page.locator('input[type="password"]')
        .fill('Kush@123');

    // Click login button
    await page.locator('button').last().click();

    // Wait for dashboard
    await page.getByPlaceholder('Search by name or phone number...')
        .waitFor({ timeout: 60000 });

    console.log('Login successful');

    // Navigate through dashboard
    const menus = [
        'Prime',
        'Public',
        'Revolution',
        'Wallet',
        'Profile',
        'Support',
        'Settings'
    ];

    for (const menu of menus) {
        try {
            await page.getByText(menu, { exact: true })
                .first().click({ timeout: 5000 });

            await page.waitForTimeout(1500);

            console.log(`${menu}: PASSED`);
        } catch (error) {
            console.log(`${menu}: FAILED`);
        }
    }

    // Return to Prime
    await page.getByText('Prime', { exact: true })
        .first().click();

    await page.pause();
})();
