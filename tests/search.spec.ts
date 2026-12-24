import {test, Page, } from '@playwright/test';

test('Search on google', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://www.google.com');

    await page.getByRole('combobox', {name: 'Search'}).fill('Selenium Automation');

    await page.getByText('selenium automation testing jobs').click()


    await page.pause();

})

test('Search on amazon', async({page})=>{

    //right click is also known as context menu

    await page.goto('https://www.amazon.com');

    await page.getByRole('searchbox', {name: 'Search Amazon'}).fill('Macbook');

    await page.getByRole('button', {name: 'mackbook pro charger'}).click();


    await page.pause();

})