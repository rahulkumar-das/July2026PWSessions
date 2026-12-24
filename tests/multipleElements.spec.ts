import {test, expect, Locator} from '@playwright/test'

test('capture multiple element tests - part 1', async ({ page }) => {
    await page.goto('https://orangehrm.com/contact-sales');

   let totalLinks: number = await page.getByRole('link').count();
   console.log(`total number of links: ${totalLinks}`);

 let totalImages: number = await page.getByRole('img').count();
   console.log(`total number of links: ${totalImages}`);


});


test('capture multiple element tests - part 2', async ({ page }) => {
    await page.goto('https://orangehrm.com/contact-sales');

    let allLinks: Locator[] = await page.getByRole('link', {includeHidden: false}).all();
    console.log(`total links: ${allLinks.length}`);

    for(let ele of allLinks){
        let text = await ele.textContent(); //can use .innerText() to avoid space
        let hrefVal = await ele.getAttribute('href');
        console.log(text, ': ', hrefVal);

        //broken links
    }


});

test('capture multiple element tests - part 3', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home');

    let allTextContents: string[] = await page.getByRole('link', {includeHidden: false}).allTextContents();
    //console.log(allTextContents);

    for(let ele of allTextContents){
        if(!(ele.length === 0)){

            console.log(ele);
        }
    }
   


});

test('capture multiple element tests - part 4', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home');

    let allInnerTexts: string[] = await page.getByRole('link', {includeHidden: false}).allInnerTexts();
    //console.log(allTextContents);

    for(let ele of allInnerTexts){
        if(!(ele.length === 0)){

            console.log(ele);
        }
    }
   


});

test('capture multiple element tests - part 5', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    let alltextBoxLocator: Locator[] = await page.getByRole('textbox').all();
    console.log(alltextBoxLocator.length);

    for(let ele of alltextBoxLocator){
       console.log(await ele.getAttribute('placeholder'));
    }
   


});