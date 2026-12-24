import {test, expect} from '@playwright/test';

//parent ---> child --> child--->
//parent.child.child
//page.getBy().getBy()
//page.getBy().locator(xpath/css)
//page.locator(xpath/css).locator(xpath/css)
//page.locator(xpat/css).getBy()

test('locator chain test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.locator('form').getByRole('textbox', {name: 'First Name'}).fill('Rahul');
    await page.locator('form').getByRole('checkbox').click();

    let rightPanelLinksCount = await page.locator('#column-right').getByRole('link').count();
    console.log(rightPanelLinksCount);

    await page.locator('#column-right').getByRole('link', {name: 'Login'}).click();

    await page.pause();



});

test('locator chain test with filter method', async({page})=>{

    await page.goto('https://qavbox.github.io/demo/webtable/');

    await page.locator('#table01')
    .locator('tr')
    .filter({hasText: 'Selenium'})
    .getByRole('checkbox')
    .click();

    await page.locator('#table01')
    .locator('tr')
    .filter({hasText: 'Coded UI'})
    .getByRole('button', {name: 'Delete'})
    .click();

   

    await page.pause();



});

test('webtable select with text method', async({page})=>{

    await page.goto('https://qavbox.github.io/demo/webtable/');

    let salary = await page.locator('#table02')
    .locator('tr')
    .filter({hasText: 'Ashton Cox'})
    .locator('td')
    .last()
    .innerText();
   
    console.log(salary);
    await page.pause();



});

test('webtable with row data test', async({page})=>{

    await page.goto('https://qavbox.github.io/demo/webtable/');

    let userData = await page.getByRole('table')
    .last()
    .getByRole('row')
    .filter({hasText: 'Ashton Cox'})
    .innerText();
   
   console.log(userData);
    await page.pause();



});


test('select all checkbox in a webtable test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');

    let checkBoxes = await page.getByRole('table')
    .getByRole('row')
    .getByRole('cell')
    .getByRole('checkbox')
    .all();

    for(let ele of checkBoxes ){
        await ele.click();
        await page.waitForTimeout(500);
    }
   
  
    await page.pause();



});

test('full webtable data print test', async({page})=>{

    await page.goto('https://www.w3schools.com/html/html_tables.asp');

    let webTableData = await page
    .locator('table')
    .first()
    .locator('tr')
    .locator('td')
    .allInnerTexts()

    for(let ele of webTableData ){
        console.log(ele);
        console.log("===============================");
     
    }
   
  
    await page.pause();



});