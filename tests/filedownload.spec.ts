import { test, expect, Locator } from '@playwright/test';
import fs from 'fs';

test('file download test', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/download');

    let [download] = await Promise.all([
        page.waitForEvent('download'), //listner

        page.getByRole('link', {name: 'Images.txt', exact: true}).click()

    ]);

    //during the download, make sure there is no failure during the download process

    expect(await download.failure()).toBeNull(); // for successful download failure message will be NULL


    //get the file name
    console.log(`file name: ${download.suggestedFilename()}`);

    //save to specific path:
    let filePath = './downloads/'+download.suggestedFilename();
    await download.saveAs(filePath);

    //verify the file exisits or not
    expect(fs.existsSync(filePath)).toBeTruthy();

    //filesize
    let fileSize = fs.statSync(filePath).size;
    console.log(fileSize);


    await page.pause();

    
});
