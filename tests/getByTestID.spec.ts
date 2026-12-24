import {test, expect, Locator} from '@playwright/test'

test('custom test id', async ({ page }) => {
     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

   let placeHolderValue: string| null = await page.getByRole('textbox', {name: 'First Name'}).getAttribute('placeholder');
    console.log(placeHolderValue);

    let idValue: string| null = await page.getByRole('textbox', {name: 'First Name'}).getAttribute('id');
    console.log(idValue);

await page.pause();
});
