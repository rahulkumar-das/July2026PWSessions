import {test, Page, chromium, Browser, Locator, BrowserContext} from '@playwright/test';

test('right context click test', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

    await page.getByText('right click me', {exact: true}).click({button: 'right'});

    await page.getByRole('listitem').filter({ hasText: 'Edit' }).click()


    await page.pause();

})

test('level 2 menu submenu handling', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://spicejet.com/');

    await page.getByText('Travel Policies', {exact: true}).hover();
    await page.getByText('Passenger Rights', {exact: true}).waitFor({state: 'visible'})

    await page.pause();

})


test('level 4 menu submenu handling', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://bigbasket.com/');
    await page.getByRole('button', {name: 'Shop By Category'}).click();
    await page.getByRole('link', {name: 'Beverages'}).click();
    await page.getByRole('link', {name: 'Tea'}).click();
    await page.getByRole('link', {name: 'Green Tea'}).click();

    console.log(await page.title());

    await page.pause();

})

test('Drag and Drop', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');

    let sourceEle = page.locator('#draggable')
    let targetEle = page.locator('#droppable')

    await sourceEle.dragTo(targetEle);

    await page.pause();

})

test('keyboard Enter test', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    let searchBox= page.getByRole('textbox', {name: 'Search', exact: true})
    await searchBox.fill('MacBook');
    
    //press enter
    await searchBox.press('Enter');

    
    await page.pause();

})


test('keyboard Tab Sequence Accessibility form test', async({page})=>{

    //Just create only one locator and submit the whole form - Interview question

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    let firstName= page.getByRole('textbox', {name: 'First Name'})
    await firstName.fill('Rahul');

    await page.keyboard.press('Tab');
    await page.keyboard.type('Das');

    await page.keyboard.press('Tab');
    await page.keyboard.type('das@gmail.com')

    await page.keyboard.press('Tab');
    await page.keyboard.type('9638527410')

    await page.keyboard.press('Tab');
    await page.keyboard.type('np@123')

    await page.keyboard.press('Tab');
    await page.keyboard.type('np@123')

    await page.keyboard.press('Tab'); //no - radio button
    await page.keyboard.press('ArrowLeft');

    await page.keyboard.press('Tab'); //privacy policy
    await page.keyboard.press('Tab'); //reached checkbox
    await page.keyboard.press('Space'); //click on the checkbox

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    
    await page.pause();

})

test('keyboard copy paste test', async({ browser})=>{

    let context:BrowserContext = await browser.newContext();
    let parentPage = await context.newPage();

     await parentPage.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    // let firstName= page.getByRole('textbox', {name: 'First Name'})
    // await firstName.fill('Rahul');

    // await firstName.press('ControlOrMeta+A') // ctrl+A
    // await firstName.press('ControlOrMeta+C') //ctrl+C

    // let lastName = page.getByRole('textbox', {name: 'Last Name'})
    // await lastName.press('ControlOrMeta+V');

    //open in new window


    //await parentPage.getByRole('link', {name: 'Forgotten Password'}).click({modifiers: ['ControlOrMeta']})

    let [childWindow] = await Promise.all([
        context.waitForEvent('page'),
        parentPage.getByRole('link', {name: 'Forgotten Password'}).click({modifiers: ['ControlOrMeta']}) //right click + click
    ])

    childWindow.waitForLoadState();
    childWindow.bringToFront()

     await parentPage.pause();
})