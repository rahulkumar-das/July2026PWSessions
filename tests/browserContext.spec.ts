//browser context
//multi user feature

import {test, expect, Locator, BrowserContext, Page} from '@playwright/test'

//fixtures: browser, page, context, request

test('Browser context with multi user chat window test', async ({ browser }) => {

   let ctx1: BrowserContext = await browser.newContext();
   let ctx2: BrowserContext = await browser.newContext();
   //let ctx3: BrowserContext = await browser.newContext();

   let page1: Page = await ctx1.newPage();
   let page2: Page = await ctx2.newPage();

   await page1.goto('http://localhost:3000'); //naveen
   await page2.goto('http://localhost:3000'); //mansi

   await page1.getByRole('textbox', {name: 'Enter username (e.g. alice, bob'}).fill('Naveen');
   await page1.getByRole('button', {name: 'Join Chat'}).click();
   
   await page2.getByRole('textbox', {name: 'Enter username (e.g. alice, bob'}).fill('Mansi');
   await page2.getByRole('button', {name: 'Join Chat'}).click();


   await page1.getByRole('textbox', {name: 'Type a message...'}).fill('Hi Mansi - how are you?');
   await page1.getByRole('button', {name: 'Send'}).click();
   
   await page2.getByRole('textbox', {name: 'Type a message...'}).fill('Hi Naveen - I m good how r you do we have session today?');
   await page2.getByRole('button', {name: 'Send'}).click();
   
// await page1.pause();
// await page2.pause();

await page1.close();
await ctx1.close();

await page2.close();
await ctx2.close();

await browser.close();
});