
//IIFE

import { Browser, chromium, firefox, Page, webkit } from "@playwright/test";

//Browser --> Page --> URL --> elements

(async () =>{

    //chromium: CFT
   //let browser: Browser = await chromium.launch({headless: false});

   //chrome
   //let browser: Browser = await chromium.launch({headless: false, channel: `chrome` });

   //edge
  // let browser: Browser = await chromium.launch({headless: false, channel: `msedge` });

  //firefox - nightly
  //let browser: Browser = await firefox.launch({headless: false});

  //webkit
  let browser: Browser = await webkit.launch({headless: false});

   let page: Page = await browser.newPage();

   await page.goto(`https://naveenautomationlabs.com/opencart/index.php?route=account/login`);

   let title: string = await page.title();
   console.log(`page title is ${title}`);

   let pageUrl: string = page.url();
   console.log(`page url is: ${pageUrl}`);

   await page.close();
   await browser.close();



})();

//no automatic browser open/close
//pw will just run it without using config file
//no parallel run
//no screenshot/ no report