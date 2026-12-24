import {test, expect, Locator} from '@playwright/test'

test('page loading state test', async ({ page }) => {
     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', {waitUntil: 'load'});

     //load: all the resources (images, elements, css, scripts, any other 3rd party elements/ scripts) are completely loaded
     //domcontentloaded: DOM is ready
     //networkidle: no network activity for 500ms - not good for testing
     //commit: consider operation to be finished when network response is received and the document started loading

    await page.getByRole('textbox', {name: 'First Name'}).pressSequentially('naveen automation', {delay: 500}); //500ms

await page.pause();
});
