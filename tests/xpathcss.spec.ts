import {test, expect, Locator} from '@playwright/test'

test('xpath css selector test', async ({ page }) => {
     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

     //css:
     //id: #id
     //tagname#id
    await page.locator("input#input-firstname").fill('Rahul'); // OR see below
    //await page.getByRole('textbox', {name: 'First Name'}).fill('Rahul');
    let totalLinks = await page.locator('//a[@href]').count(); // total number of links available
    console.log(totalLinks);


    //xpath with text: header, para, span, div with text
    //htmltag[text() = 'value']

    let header = await page.locator("//h1[text() = 'Register Account']").innerText();
    console.log(header);

    //xpath with text and attribute
    // <a forgotten password id = '' class = ''>
    //htmltag[text()= 'value' and attr = 'value']

    await page.locator("//a[text()='Forgotten Password' and class = 'list-group-item']");

    //contains with attr:
    //htmltag[contains(@attr, 'value')]

    await page.locator("//input[contains(@placeholder, 'First')]").fill('Das')

    //contacins() with text():
    //htmltag[contains(text(), 'value')]

    //------------------------------------------------------------------------------------------
    //CSS Selector:
    //1. id: #id
    //tagname#id

    //2.class .
    //tagname.classname
    //multiple class
    // <div class = 'alert alert-danger alert-dismissible'>
    //div.alert.alert-danger.alert-dismissble

    //3. other attribute
    //htmltag[@attr='value'] -- xpath

    //htmltag[attr1='value'][attr2='value'][attr3='value']
    //input[name='email'][placeholder='E-Mail Address'] - css selector



await page.pause();
});

test('select dropdown test', async ({ page }) => {
     await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');

    await page.getByTestId('country-select').selectOption('United States');

await page.pause();
});
