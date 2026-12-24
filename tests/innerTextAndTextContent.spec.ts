import {test, expect, Locator} from '@playwright/test'

test('innertext and textcontent test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    // text for the element with spaces, special chars &&&&, DOM text
   let header1: string | null = await page.getByRole('heading', {name: 'Register Account', level: 1}).textContent();
   console.log(header1);

   //whaterver the text is visible on the page to the user - no hidden text, no spaces
   let header2: string | null = await page.getByRole('heading', {name: 'Register Account', level: 1}).innerText();
console.log(header2);

});