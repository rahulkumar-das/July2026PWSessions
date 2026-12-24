import {test, expect, Locator} from '@playwright/test'

test('locator test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');


    let header = await page.getByRole('heading', {name: 'Returning Customer', level: 2}).textContent();
    console.log(header);

    await page.getByRole('textbox', {name: 'E-Mail Address'}).fill('rahul@gmail.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('test@123');

    await page.getByRole('button', {name: 'Login'}).click();

   //await page.getByRole('link', {name: 'Register'}).click();
   //await page.getByRole('link', {name: 'Register', exact: true}).click();

   await page.getByRole('link', {name: 'Forgotten Password'}).nth(0).click();

await page.pause();
});
