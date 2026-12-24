import {test, Page, expect } from '@playwright/test';

//wait
//script --> App (slow, medium, fast) - 5, 10, 20 ....
//static wait - waitForTimeOut(5000);
//explicit or dynamic wait: timeOut: 10secs.....element is coming on the page:
    //1. already there: 0sec
    //2. element is there after 5 seconds....5 seconds....
    //3. element is not even there on the page after 10 secs....throw timeout error


//timeout for the test is 60 seconds....for full test case

//but what if tests in this spec file requires more than 60 seconds. eg 70k sec

test.setTimeout(70000); // all the test in this spec file gets 70 secs each to complete

test('Wait test', async({page}) =>{

    //test.setTimeout(70000); -- if want to set timeout just for one case. NOT GOOD Approach

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    // let firstName = page.locator('#input-firstname');
    // await firstName.fill('Rahul', {timeout: 10000 }); //getting 10 seconds to fill the value.
    // if you dont write timeout then the default timeout is 0. actionTimeout can be increated from config.ts

    // await page.locator('#input-lastname').fill('automation'); //here it will wait for the time mentioned in config.ts - 15sec

    // await page.getByRole('button', {name: 'Continue'}).click({timeout: 25000}); //25 secs...if element appread in 17 seconds
    //then rest of the 8 seconds will be ignored, it wont wait

//    let headerElement =  page.getByRole('heading', {name: 'Register Account', level: 1});
//     await expect(headerElement).toBeVisible();

/*
---------------------------------------------------------------------------------------
waitForSelector() - only for CSS and XPath. Discouraged to use like this
*/

//  let firstNameElement =  await page.waitForSelector('#input-firstname', {timeout: 5000, state: 'visible'});
//  await firstNameElement.fill('Rahul');



/*
---------------------------------------------------------------------------------------
waitFor() - RECOMMENDED
*/

let firstNameLocator = await page.getByRole('textbox', {name: 'First Name'})
await firstNameLocator.waitFor({state: 'visible'}); //4 states are present here -- to find the element
await firstNameLocator.fill('Rahul'); //perform the action.  DO NOT use waitFor with an action



    await page.pause();

})



/*

                DEFAULT TIMEOUT
    1. total timeout for a single test case: 30 seconds
    if you want to increase, increase it from config.ts - timeout: 60000 

    2. Action timeout: 0 sec
    override it by adding actionTimeout: 10000 in use object

    3. Expect/ Assertion timeout: 5 secs
    Override by using expect:{ timeout: 10000} above the use object

    4.Navigation timeout: 0 secs
    Override by using navigationTimeout: 10000 in use object




*/