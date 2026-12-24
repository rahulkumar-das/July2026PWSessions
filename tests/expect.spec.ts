import {test, expect} from '@playwright/test';

test('expect assertions test', async({page})=>{
    // await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    // expect(page.url()).toContain('account/register');

    // let header = page.getByRole('heading', {name: 'Register Account'});
    // let headerVisible = await expect(header).toBeVisible();

    // await expect(header).toHaveText('Register Account');
    // //if the above assertion fails test will be terminated immediately

    //  await expect.soft(header).toHaveText('Register Account123'); //softAssertion
    // // if soft assertion fails then code will move to next line execution
    
    // console.log('Hello automation.....');

    // await expect.soft(page.locator('asode#column-right a')).toHaveCount(13);

    // await page.getByRole('textbox', {name: '* First Name'}).fill('Rahul D');
    // await expect(page.getByRole('textbox', {name: '* First Name'})).toHaveValue('Rahul D') // checking if i have the same value


    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
    await expect(page.getByTestId('country-select').locator('option')).toHaveCount(6);


    await page.getByTestId('country-select').selectOption('India')
    await expect(page.getByTestId('country-select')).toHaveValue('in') //pass the value of @value attribute


    await page.pause();

})

test('expect assertions for element state test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');

    await expect(page.locator('#register-btn')).toBeDisabled();

    await expect(page.locator('#firstname')).toBeEmpty();

    await expect(page.locator('#email')).toBeEditable();

   // await expect(page.locator('#username')).toBeDisabled(); //if Disable property is not there in DOM then toBeDisabled cant be used
    await expect(page.locator('#username')).not.toBeEditable() //this is the way then to validate


    await page.getByRole('checkbox', {name: 'I agree to the Terms of Service and Privacy Policy'}).check();
    expect(page.getByRole('checkbox', {name: 'I agree to the Terms of Service and Privacy Policy'})).toBeChecked()


    await page.pause();

})

test('expect assertions for element attributes test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');

    await expect(page.locator('#firstname')).toHaveAttribute('type', 'text');
    await expect(page.locator('#firstname')).toHaveAttribute('placeholder', 'Enter first name')

    await expect(page.locator('#username')).toHaveAttribute('readonly', '')

    await page.pause();

})

//AAA Pattern:

/*

test:
- test steps

Assertions
AAA - Arrange Act and Assert pattern

hard assertions: Only 1
soft: many soft assertions

*/