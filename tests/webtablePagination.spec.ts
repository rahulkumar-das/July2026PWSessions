import {test, Page, BrowserContext, Locator} from '@playwright/test'



test('Webtable with pagination ith single selection test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while(true){

        let isUserPresent: Boolean = await page.getByRole('cell', {name: 'john_doeee'}).first().isVisible();

        if(isUserPresent){
            //user is found on the first page
            //click the checkbox
            await page.locator('#dataTable').locator('tr')
            .filter({hasText: 'john_doeee'}).first()
            .getByRole('checkbox').click();

            break;

        } else{
            //username is not present on the 1st page, pagination logic:
            //click on next icon:

           let nextEle = page.getByRole('button', { name: '›' });

           let isDisabled = await nextEle.isDisabled();
           if(isDisabled){
            //pagination is over
            break;
           }

           await page.waitForTimeout(2000);
           await nextEle.click();

        }



    }


    await page.pause();

})

test('webtable pagination with multiselection', async({page})=>{

 await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

 while(true){

            //click the checkbox of every matching user on the current page
            let allUserChecks = await page.locator('#dataTable').locator('tr')
            .filter({hasText: 'john_doe'})
            .getByRole('checkbox').all();

            //click on all the avaiable options

            if(allUserChecks.length>0){
                for(let ele of allUserChecks){
                    await ele.click();
                }
            }

           
            //go to next page
           let nextEle = page.getByRole('button', { name: '›' });

            //if next page button is disabled then break
           let isDisabled = await nextEle.isDisabled();
           if(isDisabled){
            //pagination is over
            break;
           }

           await page.waitForTimeout(2000);
           await nextEle.click();

        



    }




  await page.pause();
})