import {test, Page, BrowserContext, Locator} from '@playwright/test'



test('Two window application', async({browser})=>{

    /*
    the hirearchy is:
    First create a context -> that context will have pages(s)
    first page name from context is parentPage, then second is childWindowPage

    */

   let context: BrowserContext = await browser.newContext();
   let parentPage = await context.newPage();

   await parentPage.goto('https://orangehrm.com/contact-sales'); //parent window

   let [childWindowPage] = await Promise.all([
    context.waitForEvent('page'), //new page event -- starts listening the page event in the browser
    parentPage.getByRole('link', {name: 'About Us'}).click() //will give the child window

   ]);

   await childWindowPage.waitForLoadState(); //child page should be loaded completely

   let allPages = context.pages();
   console.log(`Total number of Pages: ${allPages.length}`);

   //to use the childWindowPage
   await childWindowPage.bringToFront(); //work on the new tab
   console.log(`The title of child window page is ${await childWindowPage.title()}`);

   //to close the childWindowPage
   await childWindowPage.close();

   //safe side 
   await parentPage.bringToFront();
   console.log(`Coming back to parent window: ${await parentPage.title()}`);


    await parentPage.pause();
});

test('Multi window application', async({browser})=>{

    /*
    the hirearchy is:
    First create a context -> that context will have pages(s)
    first page name from context is page, then second is childWindowPage
    both parent and child page belongs to context

    */

   let context: BrowserContext = await browser.newContext();
   let parentPage = await context.newPage();

   await parentPage.goto('https://orangehrm.com/contact-sales'); //parent window

   //array of links locator
   let links:Locator[] = [
    await parentPage.getByRole('link', {name: 'About Us'}),
    await parentPage.getByRole('link', {name: 'Contact Us'}),
    await parentPage.getByRole('link', {name: 'Become a Partner'}),
    await parentPage.getByRole('link', {name: 'Press Releases'}),

   ];

   let childWindowPages: Page[] = [];

   //open all the 4 windows/tabs:
   for (let link of links){
    let [childWindow] =  await Promise.all([
        context.waitForEvent('page'),
        link.click()
    ]);

    await childWindow.waitForLoadState(); // wait for this tab to load
    childWindowPages.push(childWindow); // save this tab for later in the array
    
   }

   for (let tab of childWindowPages){
    await tab.bringToFront();
    console.log(`Title of tab is: ${await tab.title()}`);
    await tab.waitForTimeout(1000);
    await tab.close();
   }


    await parentPage.pause();
});