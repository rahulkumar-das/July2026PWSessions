import {test, Page} from '@playwright/test';

//IMPORTANT COMMAND to freeze browser - setTimeout(() => { debugger; }, 3000);


//Pseudo element
// ::before
// ::after

test('Pseudo element', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    //javascript -- need to inject in the browser using page.evaluate();

    let content = await page.evaluate(()=> {

        return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before').getPropertyValue('content');

    });

    console.log(content);

    let color = await page.evaluate(()=> {

        return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before').getPropertyValue('color');

    });
     console.log(color);

    //capture title without using page.title

    let title = await page.evaluate(()=>{
        return document.title
    })
    console.log(title);

   


})

