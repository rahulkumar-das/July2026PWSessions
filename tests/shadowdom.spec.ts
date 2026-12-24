import { test, Page, chromium, Browser, FrameLocator, Frame } from '@playwright/test';

test('Shadow DOM element test', async ({ page }) => {

    //Xpaths for shadow dom does not work, use getBy only

    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html');

    await page.getByRole('button', { name: 'Click Me' }).click();

    await page.getByPlaceholder('Enter Username').fill('Rahul');

    await page.pause();

    //note you cannot automate closed shadow dom

})