import { test, Page, chromium, Browser, FrameLocator, Frame, expect, Locator } from '@playwright/test';

//SVG element - Xpaths are not supported so use //*[local-name()='svg']

test('Flipkart SVG Icon element test', async ({ page }) => {

      // Close Flipkart's login popup whenever it blocks an action
    await page.addLocatorHandler(
        page.getByRole('button', { name: '✕' }),
        async (closeBtn) => {
            await closeBtn.click();
        }
    );
    await page.goto('https://www.flipkart.com');

    await page.getByRole('textbox',{ name: 'Search for Products, Brands and More'}).fill('Mac Book');
    await expect(page.getByRole('textbox',{ name: 'Search for Products, Brands and More'})).toHaveValue('Mac Book')

   // await page.locator("//button[@type='submit']//*[local-name() = 'svg']").click(); //click on search icon

   await page.getByRole('button', {name: 'Search for Products, Brands'}).locator("svg[fill='none']").click();

    await page.pause();

   

});

test('SVG Graph element test', async ({ page }) => {
    await page.goto('https://www.petdiseasealerts.org/forecast-map');

    // id contains map instance CSS way to write - iframe[id*='map-instance']

    let frameLocator = page.frameLocator("iframe[id*='map-instance']");
    let allRegions: Locator[] =  await frameLocator.locator("//*[local-name() = 'g' and @class = 'region']").all(); //get all the locator array

    console.log(`Total number of regions: ${allRegions.length}`); //51

    for(let ele of allRegions){

        await ele.hover({force: true});
        console.log(await ele.getAttribute('id'));
        await page.waitForTimeout(5000); //reduce it
    }


    await page.pause();

   

});