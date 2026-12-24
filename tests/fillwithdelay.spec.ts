import {test, expect, Locator} from '@playwright/test'

test('fill value with a delay', async ({ page }) => {
     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.getByRole('textbox', {name: 'First Name'}).pressSequentially('naveen automation', {delay: 500}); //500ms

await page.pause();
});
