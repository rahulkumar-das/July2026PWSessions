import {test, expect, Locator} from '@playwright/test'

test('xpath css selector test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');

    await page.locator("//td[text() = 'Joe.Root']/preceding-sibling::td/input[@type='checkbox']").click();

    let essVal = await page.locator("//td[text()='Joe.Root']/following-sibling::td/span[@class='role-ess']").innerText();
    console.log(essVal);

    

    await page.pause();


});
