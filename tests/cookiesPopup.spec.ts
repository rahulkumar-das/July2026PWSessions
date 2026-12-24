import { test, expect, Locator } from '@playwright/test';


test('random cookies popup killer test', async ({ page }) => {

    //custom cookie handler:

    await page.addLocatorHandler(
        page.getByRole('button', {name: 'Allow all', exact: true}), // this locator gets captured in ele
        async(ele)=>{
            await ele.click();
            console.log('cookie banner popup accepted');
        }
    );

    //register your popup before entering the website
    // the handler will interfer with the cookie popup only when i am performing some action.
    //just opening the website wont work
     await page.goto('https://orangehrm.com/contact-sales');

     await page.getByRole('textbox', {name: 'Full Name'}).fill('Rahul');

     await page.pause();

});

test('flipkart login page test', async({page})=>{

    await page.goto('https://www.flipkart.com/');

    await page.addLocatorHandler(
        page.locator("//span[@role='button' and @class='b3wTlE']"),
        async(ele)=>{
            await ele.click();
        }
    )

    await page.getByRole('textbox', {name: 'Search for Products, Brands and More'}).fill('mobile');
    await page.getByRole('button', {name:'Search for Products, Brands and More'}).click();

    await page.pause();
})