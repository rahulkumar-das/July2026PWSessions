import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test(`verify title exist`, async ({page})=>{

  await page.goto(`https://naveenautomationlabs.com/opencart/index.php?route=account/login`);
  let pageTitle: string = await page.title();
  console.log(`open cart title: ${pageTitle}`);

  //validation
  if(pageTitle === `Account Login`){
    console.log(`PASS -- title is correct`);
  }
  else{
    console.log(`FAIL -- title is incorrect`);
  }

  //await page.pause();

});
