import {test, expect, Locator} from '@playwright/test'

test('locator test', async ({page}) => {

     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

     await page.getByRole('textbox', {name: '* Password', exact: true}).fill('test@1234');
     await page.getByRole('textbox', {name: '* Password Confirm', exact: true}).fill('test@1234');

     await page.getByRole('radio', {name: 'Yes', checked: false}).click();

        page.getByTestId
     await page.pause();
})