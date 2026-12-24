//html tag: <select>

//Role: combobox
//select tag will have multiple options
//option: value ='+91', text = 'India'
//option value = 'AUS', text = 'Australia'

import { test, expect } from '@playwright/test';

test('select dropdown test', async ({ page }) => {
  await page.goto('https://orangehrm.com/contact-sales');

  await page.waitForTimeout(3000);

  await page.getByRole('combobox', {name: 'Country'}).selectOption('India'); //direct dropdown value
  await page.waitForTimeout(3000);

  await page.getByRole('combobox', {name: 'Country'}).selectOption({label: 'Aruba'}); //visible text
  await page.waitForTimeout(3000);

   await page.getByRole('combobox', {name: 'Country'}).selectOption({value: 'Denmark'}); //value attribute
   await page.waitForTimeout(3000);

   await page.getByRole('combobox', {name: 'Country'}).selectOption({index: 10}); //index number
   await page.waitForTimeout(3000);

   let currenVal = await page.getByRole('combobox', {name: 'Country'}).inputValue(); 
   console.log(currenVal);

  await page.pause();
});


test('multiselect dropdown test', async ({ page }) => {
  await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html');
  //multiple attribute with select html tag should be there.

  let selectedOptions: Array<string> = await page.getByRole('listbox').selectOption(['January', 'May', 'November']);

  console.log(selectedOptions);

  await page.pause();
});