import { test, expect } from '@playwright/test'

// Demo site: a todo app that saves every todo in the browser's local storage
// under the key 'react-todos'
const APP_URL = 'https://demo.playwright.dev/todomvc';
const STORAGE_KEY = 'react-todos';


test('1. read, write, remove and clear local storage', async ({ page }) => {

    // local storage belongs to a website, so open the site first
    await page.goto(APP_URL);

    // SET a value
    await page.evaluate(() => localStorage.setItem('theme', 'dark'));

    // GET a value
    const theme = await page.evaluate(() => localStorage.getItem('theme'));
    console.log('theme =', theme);
    expect(theme).toBe('dark');

    // GET everything stored for this site
    const allItems = await page.evaluate(() => JSON.stringify(localStorage));
    console.log('all local storage =', allItems);

    // REMOVE one item
    await page.evaluate(() => localStorage.removeItem('theme'));
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();

    // CLEAR everything
    await page.evaluate(() => localStorage.clear());
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
});


test('2. the app writes to local storage when we add todos', async ({ page }) => {

    await page.goto(APP_URL);

    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Learn Playwright');
    await newTodo.press('Enter');
    await newTodo.fill('Practice local storage');
    await newTodo.press('Enter');

    // read what the app saved; pass the key into the browser as an argument
    const saved = await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
    console.log('saved todos =', saved);

    // the value is a JSON string, so parse it into an array
    const todos = JSON.parse(saved!);
    expect(todos).toHaveLength(2);
    expect(todos[0].title).toBe('Learn Playwright');
});


test('3. put data into local storage BEFORE the page loads', async ({ page }) => {

    // addInitScript runs in the browser before any of the site's own code,
    // so the app finds these todos already saved when it starts
    await page.addInitScript((key) => {
        const todos = [
            { id: '1', title: 'Todo added through local storage', completed: false },
            { id: '2', title: 'No typing needed', completed: true },
        ];
        localStorage.setItem(key, JSON.stringify(todos));
    }, STORAGE_KEY);

    await page.goto(APP_URL);

    // the UI shows the todos we put in local storage
    await expect(page.getByTestId('todo-title')).toHaveText([
        'Todo added through local storage',
        'No typing needed',
    ]);
});


test('4. save local storage with storageState and reuse it', async ({ page, browser }) => {

    // add a todo in the first browser session
    await page.goto(APP_URL);
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('I survive into a new session');
    await newTodo.press('Enter');

    // save cookies + local storage of this session into a file
    await page.context().storageState({ path: 'test-results/todo-state.json' });

    // open a brand-new browser context (like a fresh incognito window)
    // and load the saved state into it
    const newContext = await browser.newContext({ storageState: 'test-results/todo-state.json' });
    const newPage = await newContext.newPage();
    await newPage.goto(APP_URL);

    // the todo is still there, because local storage was restored
    await expect(newPage.getByTestId('todo-title')).toHaveText(['I survive into a new session']);

    await newContext.close();
});
