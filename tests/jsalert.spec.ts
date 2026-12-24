import { test, expect, Locator, Dialog } from '@playwright/test'

//javascript alerts - alert, confirm, prompt
//1. alert - message + ok button
//2. confirm: are you sure - message + ok/cancel button
//3. prompt: textbox + message + ok/cancel button

test('JS Alert PopUp handle test', async ({ page }) => {

    //PW handler is running bydefault and it will close any alert it sees automatically
    //if you want to do something with popups you will have to write a custom handler

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    //custom handler/listner: use on method
    //use once method to activate only once and then turn off

    let myJSHandler = async (popup: Dialog) => {

        if(popup.type() === 'alert'){
            console.log(popup.message());
            await popup.accept();
        }

         if(popup.type() === 'confirm'){
            console.log(popup.message());
            await popup.accept();
        }

         if(popup.type() === 'prompt'){
            console.log(popup.message());
            await popup.accept('Rahul alert testing'); // enter message and click on ok
        }

    };

    page.on('dialog', myJSHandler); // turn on the handler



    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Click for JS Alert' }).click(); //alert
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click(); //confirm
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Click for JS Prompt' }).click(); //prompt
    await page.waitForTimeout(3000);


    await page.pause();


    //-------------------------------------//
    //after this line i dont want my custom handler to interfere
    //use page.off to turn off the same above handler. for that you need to save the above anonymous function in a const

    page.off('dialog', myJSHandler); // turn off the handler here that was turned on

});