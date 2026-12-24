import { test, expect } from '@playwright/test';

// Public OrangeHRM demo site: the login details are shown on its own login page.
const BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const USERNAME = 'Admin';
const PASSWORD = 'admin123';

test('login and add an employee', async ({ page }) => {

    // Unique last name, so every run creates a new, easy-to-find employee
    const firstName = 'Alex';
    const middleName = 'MCP';
    const lastName = `Tester${Date.now()}`;

    //1. Login
    await page.goto(`${BASE_URL}/auth/login`);
    await page.getByRole('textbox', { name: 'Username' }).fill(USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    // Login worked if the dashboard opens
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    //2. Open PIM -> Add Employee
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await expect(page).toHaveURL(/pim\/addEmployee/);

    //3. Fill in the employee's name and save
    await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Middle Name' }).fill(middleName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await page.getByRole('button', { name: 'Save' }).click();

    //4. Verify: after a successful save, the new employee's Personal Details page opens
    await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();

    // The saved name is loaded into the form (toHaveValue retries until it appears)
    await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue(firstName);
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue(lastName);

    console.log(`Employee created: ${firstName} ${middleName} ${lastName} -> ${page.url()}`);
});
