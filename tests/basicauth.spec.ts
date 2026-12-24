
//basic auth: username and password
//supplu the username/password with httpcredentials
//NO DOM/ NO HTML

import { test, expect } from '@playwright/test';

test.use({
    httpCredentials:{
        username:'admin',
        password: 'admin'
    }
});



test('basoc auth test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/basic_auth');
  //multiple attribute with select html tag should be there.

  let successMesage = await page.getByText('Congratulations! You must have the proper credentials.', {exact: true}).isVisible();
  console.log(successMesage);
});