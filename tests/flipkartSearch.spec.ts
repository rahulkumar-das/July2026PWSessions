import { test, expect } from '@playwright/test';

test('flipkart search suggestion test', async ({ page }) => {

    // Close Flipkart's login popup whenever it blocks an action
    await page.addLocatorHandler(
        page.getByRole('button', { name: '✕' }),
        async (closeBtn) => {
            await closeBtn.click();
        }
    );

    await page.goto('https://www.flipkart.com');

    const searchBox = page.getByRole('textbox', { name: 'Search for Products, Brands and More' });

    // Suggestions are links inside a list; take the first one that starts with "mobile"
    const firstSuggestion = page.getByRole('listitem').getByRole('link', { name: /^mobile/ }).first();

    // The login popup can appear WHILE typing and steal the focus, so the letters go into the popup.
    // toPass() retries this whole block until it succeeds (or 30s pass).
    await expect(async () => {
        await searchBox.fill('');                                    // start with an empty box
        await searchBox.pressSequentially('mobile', { delay: 100 }); // type key by key, like a user
        await expect(searchBox).toHaveValue('mobile');               // make sure the text really went in
        await firstSuggestion.click({ timeout: 5000 });
    }).toPass({ timeout: 30000 });

    // Clicking a suggestion opens its search results page
    await expect(page).toHaveURL(/search\?q=mobile/);
    console.log(`Opened: ${await page.title()}`);
});
