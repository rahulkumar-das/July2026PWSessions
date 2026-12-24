import { test, Page, chromium, Browser, Locator } from '@playwright/test';

test('single file upload', async ({ page }) => {

    //type = file attribute must be there... 

    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');


    await page.locator('#single-file').setInputFiles('C:/Users/rahul/Music/CG/RahulkumarDas_Resume.pdf'); //upload this file

    await page.locator('#single-file').setInputFiles([]); //remove the selected files
    await page.pause();

});

test('multiple file upload', async ({ page }) => {

    //type = file multiple attribute must be there... 

    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');

    //supply file names in array
    await page.locator('#multi-file').setInputFiles([
        'C:/Users/rahul/Downloads/Uber error ss.jpg',
        'C:/Users/rahul/Music/CG/RahulkumarDas_Resume.pdf',
        'C:/Users/rahul/Downloads/AWS Uber Voucher Error Screenshot.jpg'
    ])

    await page.pause();

});

test('file upload if type file is not present test', async ({ page }) => {

    //type = file, attribute not present 

    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');

    //to handle the file explorer thing

    let [fileUpload] = await Promise.all([
        page.waitForEvent('filechooser'), // first start the listener and then perform the click. 
        // that is how its recommended in Playwright
        page.getByRole('button', {name: 'Choose Files'}).click()
    ]);
        fileUpload.setFiles([
        'C:/Users/rahul/Downloads/Uber error ss.jpg',
        'C:/Users/rahul/Music/CG/RahulkumarDas_Resume.pdf',
        'C:/Users/rahul/Downloads/AWS Uber Voucher Error Screenshot.jpg'  
        ])

    //await page.getByRole('button', {name: 'Choose Files'}).setInputFiles('');




    await page.pause();

});