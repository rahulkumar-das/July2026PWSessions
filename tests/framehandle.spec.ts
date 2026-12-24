import {test, Page, chromium, Browser, Frame} from '@playwright/test'

test('Iframe element test', async({page})=>{

    //page -> frameLocator -> getByRole -> action, click
    await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/');

    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click(); // click on image

    //iFrame DOM
    let frameLocator =  page.frameLocator('#frame-one748593425') // capturing the frame
    await frameLocator.getByRole('textbox',{name: 'Location'}).fill('Atlanta');

    await frameLocator.getByRole('textbox', {name: 'Description'}).fill('test test');

    let header = await page.getByRole('heading', {name: 'Vehicle Registration Form', level:3}).innerText();
    console.log(header);


    await page.pause();

})

test('frame test', async({page})=>{

    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
    let frameLocatorHeader = await page.frameLocator('[name = "main"]'); //frame

    let header = await frameLocatorHeader.getByRole('heading', {level:2}).innerText();
    console.log(`header: ${header}`);

    let frameLocatorFooter = await page.frameLocator('[name = "bot"]'); //frame
    let footer = await frameLocatorFooter.getByRole('heading', {level:2}).innerText();
    console.log(`footer: ${footer}`);


    
    await page.pause();

})

test('total number of frames test', async({page})=>{

    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
    
    let framesArray:Frame[] = page.frames();
    console.log(`total number of frames: ${framesArray.length}`);

    for(let ele of framesArray) {
      let frameName=  ele.name(); //specially designed for frame output - .name
        let frameUrl = ele.url();
        console.log(`${frameName} ------- ${frameUrl}`);
    }


    
    await page.pause();

})

test('nested frames test', async({page})=>{

    await page.goto('https://www.dezlearn.com/nested-iframes-example/');
    
   let parentFrame = page.frameLocator('#parent_iframe');
   let childFrame = parentFrame.frameLocator('#iframe1');

   await parentFrame.getByRole('button', {name: 'Click Here'}).click();
   let message1 = await parentFrame.locator('#processing').innerText();
    console.log(message1);

   await page.waitForTimeout(3000);

   await childFrame.getByRole('button', {name: 'Click Here'}).click();
    let message = await childFrame.locator('#processing').innerText();
    console.log(message);

    
    await page.pause();

})