# Playwright Practice Sessions: Revision Notes

My Playwright + TypeScript practice project. Each topic below says **what it is**, shows **the code to remember**, and ends with an **interview line** you can say out loud in one breath.

---

## Contents

1. [Setup and running tests](#1-setup-and-running-tests)
2. [Playwright basics](#2-playwright-basics)
3. [Fixtures](#3-fixtures)
4. [Locators](#4-locators)
5. [XPath and CSS selectors](#5-xpath-and-css-selectors)
6. [Multiple elements](#6-multiple-elements)
7. [Reading text and attributes](#7-reading-text-and-attributes)
8. [Assertions](#8-assertions)
9. [Waits and timeouts](#9-waits-and-timeouts)
10. [Forms: dropdowns, radios, checkboxes](#10-forms-dropdowns-radios-checkboxes)
11. [Mouse and keyboard](#11-mouse-and-keyboard)
12. [Navigation](#12-navigation)
13. [Popups: JS alerts and cookie banners](#13-popups-js-alerts-and-cookie-banners)
14. [Frames](#14-frames)
15. [Shadow DOM, SVG and pseudo elements](#15-shadow-dom-svg-and-pseudo-elements)
16. [Web tables and pagination](#16-web-tables-and-pagination)
17. [Multiple windows and tabs](#17-multiple-windows-and-tabs)
18. [Browser context and multiple users](#18-browser-context-and-multiple-users)
19. [Local storage and storageState](#19-local-storage-and-storagestate)
20. [File upload and download](#20-file-upload-and-download)
21. [Basic auth](#21-basic-auth)
22. [playwright.config.ts](#22-playwrightconfigts)
23. [Git basics used for this repo](#23-git-basics-used-for-this-repo)
24. [Mistakes to avoid](#24-mistakes-to-avoid)
25. [Rapid-fire interview round](#25-rapid-fire-interview-round)

---

## 1. Setup and running tests

```bash
npm install                  # install packages from package.json
npx playwright install       # download the browsers
```

| Command | What it does |
|---|---|
| `npx playwright test` | Run all tests |
| `npx playwright test tests/jsalert.spec.ts` | Run one file |
| `npx playwright test -g "drag"` | Run tests whose name matches "drag" |
| `npx playwright test --headed` | Show the browser |
| `npx playwright test --ui` | Open UI mode (watch, time-travel, pick tests) |
| `npx playwright test --debug` | Step through with the inspector |
| `npx playwright test --project=chromium` | Run one project (browser) from the config |
| `npx playwright show-report` | Open the HTML report |
| `npx playwright codegen <url>` | Record actions and generate code |

> `await page.pause()` (used in most of my tests) stops the test and opens the inspector, so you can look at the page.

---

## 2. Playwright basics

**Hierarchy:** `Browser → BrowserContext → Page → Locator → action`

### Without the test runner: [src/pwbrowserlauch.ts](src/pwbrowserlauch.ts)

```ts
(async () => {                                  // IIFE: a function that runs itself
  let browser = await chromium.launch({ headless: false });
  // chromium.launch({ channel: 'chrome' })     -> real Google Chrome
  // chromium.launch({ channel: 'msedge' })     -> Microsoft Edge
  // firefox.launch() / webkit.launch()         -> Firefox / Safari engine
  let page = await browser.newPage();
  await page.goto('https://...');
  console.log(await page.title(), page.url());
  await page.close();
  await browser.close();
})();
```

With a plain script you open and close everything yourself, the config is ignored, and there are no parallel runs, screenshots or reports. **The test runner (`@playwright/test`) gives you all of that.**

### With the test runner

```ts
import { test, expect } from '@playwright/test';

test('title exists test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

**Interview line:** *"Playwright supports Chromium, Firefox and WebKit with one API. Tests run through `@playwright/test`, which handles browser setup through fixtures, parallel runs, retries and reports."*

---

## 3. Fixtures

A **fixture** is something a test needs, which Playwright **sets up before** the test and **cleans up after** it, even if the test fails. You ask for it by name: `async ({ page }) => { ... }`.

| Built-in fixture | What it is | Lifetime |
|---|---|---|
| `browser` | The launched browser | Shared by tests in one worker |
| `context` | A fresh, incognito-like session | New for each test |
| `page` | A tab inside that context | New for each test |
| `request` | An API client (no browser) | New for each test |
| `browserName` | `'chromium'` / `'firefox'` / `'webkit'` | Value |

Why use them: no repeated setup code, cleanup always happens, each test is isolated, settings come from the config, and a fixture is only created when a test asks for it.

### Custom fixture

```ts
// tests/fixtures.ts
import { test as base, expect, Page } from '@playwright/test';

type MyFixtures = { loggedInPage: Page };          // label for TypeScript only

export const test = base.extend<MyFixtures>({      // normal test + my fixtures
  loggedInPage: async ({ page }, use) => {
    // COOK: setup before the test
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await use(page);   // SERVE: the test runs here

    // WASH: cleanup after the test, even if it failed
  },
});
export { expect };
```

```ts
import { test, expect } from './fixtures';         // import MY test, not Playwright's
test('open PIM', async ({ loggedInPage }) => { ... });
```

### Memory tricks

- **Cook → Serve → Wash.** `use` = serve. Code above `use` runs before the test, code below it runs after.
- **Rename → Add → Share.** `test as base` → `base.extend({...})` → `export const test`.

**When to write one:** the same setup in many files (login), page objects, test data that must be deleted afterwards, and expensive shared resources (worker scope).

**Fixture vs `beforeEach`:** `beforeEach` runs for every test in one file. A fixture is reusable across all files, runs only for tests that ask for it, and keeps setup and cleanup together.

**Interview line:** *"Fixtures give each test exactly what it needs, isolated, with setup before `use()` and teardown after. I extend `test` with `test.extend` for things like a logged-in page or page objects."*

---

## 4. Locators

A **locator** is a way to find an element. It is lazy: it searches the page **each time you act on it**, and actions **auto-wait** for the element to be ready.

### Recommended order (most to least preferred)

| # | Locator | Example |
|---|---|---|
| 1 | `getByRole` | `page.getByRole('button', { name: 'Login' })` |
| 2 | `getByLabel` | `page.getByLabel('Email')` |
| 3 | `getByPlaceholder` | `page.getByPlaceholder('Enter Username')` |
| 4 | `getByText` | `page.getByText('right click me', { exact: true })` |
| 5 | `getByTitle` / `getByAltText` | `page.getByTitle('Vehicle-Registration-Forms-and-Examples')` |
| 6 | `getByTestId` | `page.getByTestId('country-select')` (reads `data-testid` by default) |
| 7 | `locator(css / xpath)` | `page.locator('#input-firstname')` |

### Useful options

```ts
page.getByRole('heading', { name: 'Register Account', level: 1 });   // h1
page.getByRole('link', { name: 'Register', exact: true });           // exact name match
page.getByRole('radio', { name: 'Yes', checked: false });
page.getByRole('link', { includeHidden: false });
page.getByRole('link', { name: /^mobile/ });                         // regex
```

Common roles: `button`, `link`, `textbox`, `checkbox`, `radio`, `combobox` (a `<select>`), `listbox` (a multi-select), `heading`, `img`, `table`, `row`, `cell`, `listitem`, `searchbox`.

### Picking one when many match

```ts
locator.first()    locator.last()    locator.nth(0)
```

### Chaining and filtering: [tests/locatorchain.spec.ts](tests/locatorchain.spec.ts)

```ts
// parent → child → child
await page.locator('form').getByRole('textbox', { name: 'First Name' }).fill('Rahul');

// filter rows by text, then act inside that row
await page.locator('#table01').locator('tr')
  .filter({ hasText: 'Selenium' })
  .getByRole('checkbox').click();
```

**Changing the test id attribute:** in the config, `use: { testIdAttribute: 'data-test-id' }`.

**Interview line:** *"I prefer `getByRole` because it matches what the user sees and survives DOM changes. I use chaining and `filter({ hasText })` to narrow down, and CSS or XPath only as a last resort."*

---

## 5. XPath and CSS selectors

[tests/xpathcss.spec.ts](tests/xpathcss.spec.ts), [tests/webtable.xpath.spec.ts](tests/webtable.xpath.spec.ts)

### XPath

| Need | XPath |
|---|---|
| By attribute | `//input[@id='input-firstname']` |
| By text | `//h1[text()='Register Account']` |
| Text and attribute | `//a[text()='Forgotten Password' and @class='list-group-item']` |
| Contains attribute | `//input[contains(@placeholder,'First')]` |
| Contains text | `//a[contains(text(),'Forgot')]` |
| All links with an href | `//a[@href]` |
| Sibling before | `//td[text()='Joe.Root']/preceding-sibling::td/input[@type='checkbox']` |
| Sibling after | `//td[text()='Joe.Root']/following-sibling::td/span[@class='role-ess']` |
| SVG element | `//*[local-name()='svg']` |

### CSS

| Need | CSS |
|---|---|
| id | `#id` or `input#input-firstname` |
| class | `.alert` or `div.alert.alert-danger` (multiple classes) |
| attribute | `input[name='email']` |
| several attributes | `input[name='email'][placeholder='E-Mail Address']` |
| attribute contains | `iframe[id*='map-instance']` |
| starts with / ends with | `[id^='map']` / `[id$='instance']` |

**XPath vs CSS:** XPath can move **up and sideways** (parent, siblings) and match by **text**. CSS is faster and shorter but only moves **down**. XPath **does not work inside shadow DOM**.

---

## 6. Multiple elements

[tests/multipleElements.spec.ts](tests/multipleElements.spec.ts)

```ts
const count = await page.getByRole('link').count();              // number
const links = await page.getByRole('link').all();                // Locator[]
for (const link of links) {
  console.log(await link.textContent(), await link.getAttribute('href'));
}
const texts  = await page.getByRole('link').allTextContents();   // string[] (raw DOM text)
const shown  = await page.getByRole('link').allInnerTexts();     // string[] (visible text)
```

**Interview line:** *"`all()` gives me an array of locators to loop over. `allInnerTexts()` and `allTextContents()` give me all the texts in one call."*

---

## 7. Reading text and attributes

[tests/innerTextAndTextContent.spec.ts](tests/innerTextAndTextContent.spec.ts), [tests/getByTestID.spec.ts](tests/getByTestID.spec.ts)

| Method | Returns |
|---|---|
| `textContent()` | All text in the DOM, **including hidden text and extra spaces**. `string \| null` |
| `innerText()` | Only the text **visible to the user**, trimmed as displayed. `string` |
| `getAttribute('placeholder')` | An attribute's value. `string \| null` |
| `inputValue()` | The current value of an input or select |
| `page.title()` / `page.url()` | Page title / current URL |

### `textContent` vs `innerText` in detail

`textContent()` / `allTextContents()` read the DOM property `element.textContent`. `innerText()` / `allInnerTexts()` read `element.innerText`.

| | `textContent` | `innerText` |
|---|---|---|
| Hidden child text (`display:none`, `visibility:hidden`) | **Included** | **Excluded** |
| `<script>` / `<style>` inside the element | Included | Excluded |
| CSS `text-transform: uppercase` | Ignored (source text) | Applied (what the user sees) |
| Whitespace and line breaks | Raw from the HTML (indentation, newlines) | As rendered; `<br>` and block elements become `\n` |
| Speed | Faster, no layout needed | Slightly slower, triggers layout |

```html
<a href="#">
    Home
    <span style="display:none">(secret)</span>
    <span style="text-transform:uppercase">page</span>
</a>
```
- `allTextContents()` → `["\n    Home\n    (secret)\n    page\n"]`
- `allInnerTexts()` → `["Home PAGE"]`

For a plain `<h1>Register Account</h1>` both give `"Register Account"`. The only likely difference is extra whitespace from `textContent()`.

### Single vs all

| | `textContent()` / `innerText()` | `allTextContents()` / `allInnerTexts()` |
|---|---|---|
| Waits for the element | **Yes**, auto-waits until attached | **No**, returns `[]` right away if nothing matches yet |
| More than one match | **Throws** a strict mode violation | Returns every match |
| Return type | `textContent()` → `string \| null`, `innerText()` → `string` | `string[]` |

```ts
const heading = page.getByRole('heading', { name: 'Register Account', level: 1 });
await heading.textContent();   // may include extra spaces → use .trim()
await heading.innerText();     // visible text
await expect(heading).toHaveText('Register Account'); // best: normalizes whitespace and retries
```

- `{ includeHidden: false }` on `getByRole` filters **which elements** match (hidden links are skipped). It does not remove hidden text *inside* a visible element. It's also the default, so you can leave it out.
- Before using `all...()`, wait for the elements (e.g. `await expect(locator.first()).toBeVisible()`), or assert with `expect(locator).toHaveText([...])`, which retries.

**Interview line:** *"`innerText` is what the user sees, because it respects CSS and hides hidden text. `textContent` is the raw DOM text, hidden parts and whitespace included. The single versions auto-wait and are strict; the `all` versions don't wait."*

---

## 8. Assertions

[tests/expect.spec.ts](tests/expect.spec.ts)

```ts
await expect(page).toHaveTitle(/Playwright/);
await expect(page).toHaveURL(/dashboard/);

await expect(locator).toBeVisible();
await expect(locator).toHaveText('Register Account');
await expect(locator).toHaveValue('in');            // checks the value attribute, not the label
await expect(locator).toHaveCount(6);
await expect(locator).toHaveAttribute('type', 'text');
await expect(locator).toBeDisabled();
await expect(locator).toBeEditable();
await expect(locator).not.toBeEditable();           // e.g. a readonly field
await expect(locator).toBeEmpty();
await expect(locator).toBeChecked();

expect(value).toBe('dark');                          // plain values: no await, no retry
expect(value).toBeNull();
expect(value).toBeTruthy();
```

| Type | Behaviour |
|---|---|
| **Hard** `expect(...)` | Fails and **stops** the test immediately |
| **Soft** `expect.soft(...)` | Records the failure and **continues**. The test is still marked failed at the end |

- **Web-first assertions** (`expect(locator)...`) **retry** until they pass or time out (5 s by default). Always `await` them.
- **Retry a whole block:** `await expect(async () => { ... }).toPass({ timeout: 30000 })`. I used this for the Flipkart search, where a popup could steal the typing.
- **AAA pattern:** **A**rrange (go to the page, prepare data) → **A**ct (click, fill) → **A**ssert (expect).
- `toBeDisabled()` needs the `disabled` attribute. For a `readonly` field, use `not.toBeEditable()`.

**Interview line:** *"Locator assertions auto-retry, so I don't need manual waits. I use hard assertions for must-pass checks and `expect.soft` when I want to collect several failures in one run."*

---

## 9. Waits and timeouts

[tests/waits.spec.ts](tests/waits.spec.ts), [tests/pageloadstate.spec.ts](tests/pageloadstate.spec.ts)

| Wait | Use it? |
|---|---|
| **Auto-wait**: built into every action (`click`, `fill`) | Yes, the default |
| `locator.waitFor({ state: 'visible' })` | Yes, when you need to wait without acting. States: `attached`, `detached`, `visible`, `hidden` |
| `expect(locator).toBeVisible()` | Yes, waits and asserts |
| `page.waitForTimeout(3000)` | **Avoid.** A static wait, always slow, still flaky |
| `page.waitForSelector(css)` | Discouraged (old API, CSS/XPath only) |

**Static wait** always waits the full time. **Dynamic wait** stops as soon as the element is ready: if the element appears in 2 s of a 10 s timeout, it waits 2 s; if it never appears, it fails after 10 s.

### Default timeouts

| Timeout | Default | Where to change it |
|---|---|---|
| Whole test | 30 s | Config `timeout: 120000`, or `test.setTimeout(70000)` in a file |
| `expect` assertion | 5 s | Config `expect: { timeout: 10000 }` |
| Action (click, fill) | 0 = no limit (the test timeout applies) | `use: { actionTimeout: 10000 }`, or `click({ timeout: 25000 })` |
| Navigation (goto) | 0 = no limit (the test timeout applies) | `use: { navigationTimeout: 10000 }` |

### Page load states: `page.goto(url, { waitUntil: '...' })`

| State | Means |
|---|---|
| `load` (default) | Everything is loaded: images, CSS, scripts |
| `domcontentloaded` | The HTML is parsed and the DOM is ready |
| `networkidle` | No network activity for 500 ms. **Not recommended** for tests |
| `commit` | The response arrived and the document started loading |

**Interview line:** *"Playwright auto-waits for elements to be visible, enabled and stable before acting, so I avoid `waitForTimeout`. When I need an explicit wait I use `locator.waitFor()` or a web-first assertion."*

---

## 10. Forms: dropdowns, radios, checkboxes

[tests/selectDropdown.spec.ts](tests/selectDropdown.spec.ts), [tests/radiocheckboxLocator.spec.ts](tests/radiocheckboxLocator.spec.ts), [tests/fillwithdelay.spec.ts](tests/fillwithdelay.spec.ts)

```ts
// <select> has role combobox
const country = page.getByRole('combobox', { name: 'Country' });
await country.selectOption('India');              // matches value or visible text
await country.selectOption({ label: 'Aruba' });   // visible text
await country.selectOption({ value: 'Denmark' }); // value attribute
await country.selectOption({ index: 10 });        // position
console.log(await country.inputValue());          // the selected value

// <select multiple> has role listbox
await page.getByRole('listbox').selectOption(['January', 'May', 'November']);

await page.getByRole('radio', { name: 'Yes' }).check();
await page.getByRole('checkbox').check();          // .uncheck() to clear

await input.fill('Rahul');                                         // sets the value at once
await input.pressSequentially('naveen', { delay: 500 });          // types key by key, like a user
```

`fill` vs `pressSequentially`: use `pressSequentially` when the page reacts to each key press, such as autocomplete suggestions.

---

## 11. Mouse and keyboard

[tests/mousekey.spec.ts](tests/mousekey.spec.ts)

```ts
await el.click({ button: 'right' });                   // right click (context menu)
await el.click({ modifiers: ['ControlOrMeta'] });      // Ctrl+click (Cmd on Mac): opens a new tab
await el.hover();                                      // menus and submenus
await source.dragTo(target);                           // drag and drop

await el.press('Enter');
await el.press('ControlOrMeta+A');                     // select all; then +C to copy, +V to paste
await page.keyboard.press('Tab');
await page.keyboard.type('Das');
await page.keyboard.press('ArrowLeft');                // move between radio buttons
await page.keyboard.press('Space');                    // tick a checkbox
```

**Interview question: "Fill a whole form using only one locator."** Fill the first field, then use `keyboard.press('Tab')` + `keyboard.type(...)` for each next field, `Space` for the checkbox and `Enter` to submit.

**Multi-level menus:** hover or click each level in order (Shop By Category → Beverages → Tea → Green Tea), using `waitFor({ state: 'visible' })` for submenus that appear on hover.

---

## 12. Navigation

[tests/backForwardButton.spec.ts](tests/backForwardButton.spec.ts)

```ts
await page.goto(url);
await page.goBack();
await page.goForward();
await page.reload();
```

---

## 13. Popups: JS alerts and cookie banners

### JavaScript dialogs: [tests/jsalert.spec.ts](tests/jsalert.spec.ts)

| Type | What it shows |
|---|---|
| `alert` | Message + OK |
| `confirm` | Message + OK / Cancel |
| `prompt` | Message + text box + OK / Cancel |

By default Playwright **auto-dismisses** dialogs. To handle them yourself, register a listener **before** the click:

```ts
const handler = async (dialog: Dialog) => {
  console.log(dialog.type(), dialog.message());
  if (dialog.type() === 'prompt') await dialog.accept('my text');
  else await dialog.accept();      // or dialog.dismiss() for Cancel
};
page.on('dialog', handler);        // on   = every time
// page.once('dialog', handler);   // once = only the next one
page.off('dialog', handler);       // off  = stop listening (needs the same function reference)
```

### Random popups and cookie banners: [tests/cookiesPopup.spec.ts](tests/cookiesPopup.spec.ts)

```ts
await page.addLocatorHandler(
  page.getByRole('button', { name: 'Allow all', exact: true }),
  async (btn) => { await btn.click(); }
);
```

- Register it **before** the popup can appear.
- It only runs **when Playwright is about to perform an action** and finds the popup in the way. Just opening the page doesn't trigger it.

**Interview line:** *"For alerts I use `page.on('dialog')`. For cookie banners or popups that appear at random, I use `addLocatorHandler`, which closes them whenever they block an action."*

---

## 14. Frames

[tests/framehandle.spec.ts](tests/framehandle.spec.ts)

An `<iframe>` is a separate page inside the page, so `page.getByRole(...)` cannot see inside it. Enter the frame first:

```ts
const frame = page.frameLocator('#frame-one748593425');
await frame.getByRole('textbox', { name: 'Location' }).fill('Atlanta');

// by name attribute
page.frameLocator('[name="main"]');

// nested frames: parent → child
const child = page.frameLocator('#parent_iframe').frameLocator('#iframe1');

// list all frames
for (const f of page.frames()) console.log(f.name(), f.url());
```

---

## 15. Shadow DOM, SVG and pseudo elements

### Shadow DOM: [tests/shadowdom.spec.ts](tests/shadowdom.spec.ts)

- Playwright's `getBy...` and **CSS** locators go into an **open** shadow DOM automatically.
- **XPath does not work** inside shadow DOM.
- A **closed** shadow DOM cannot be automated.

### SVG: [tests/svg.spec.ts](tests/svg.spec.ts)

- SVG tags live in a different XML namespace, so `//svg` fails. Use `//*[local-name()='svg']` or `//*[local-name()='g' and @class='region']`.
- CSS works normally: `locator("svg[fill='none']")`.
- `hover({ force: true })` skips the "is it actionable" checks.

### Pseudo elements (`::before`, `::after`): [tests/psuedoelement.spec.ts](tests/psuedoelement.spec.ts)

These aren't real DOM elements, so locators can't find them. Run JavaScript in the browser instead:

```ts
const content = await page.evaluate(() =>
  window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before')
        .getPropertyValue('content'));
```

- `page.evaluate(() => ...)` runs code **inside the browser** and returns the result, e.g. `document.title`.
- **Tip:** to freeze a page so you can inspect a disappearing element, run `setTimeout(() => { debugger; }, 3000);` in the DevTools console.

---

## 16. Web tables and pagination

[tests/locatorchain.spec.ts](tests/locatorchain.spec.ts), [tests/webtablePagination.spec.ts](tests/webtablePagination.spec.ts)

```ts
// a value in the row containing "Ashton Cox"
const salary = await page.locator('#table02').locator('tr')
  .filter({ hasText: 'Ashton Cox' }).locator('td').last().innerText();

// all cell texts
const cells = await page.locator('table').first().locator('tr').locator('td').allInnerTexts();
```

### Pagination logic

```ts
while (true) {
  if (await page.getByRole('cell', { name: 'john_doeee' }).first().isVisible()) {
    // found: click its checkbox, then stop
    break;
  }
  const next = page.getByRole('button', { name: '›' });
  if (await next.isDisabled()) break;   // last page: stop
  await next.click();
}
```

For **multi-select**, collect every matching checkbox on each page with `.all()`, click each one, then go to the next page until "Next" is disabled.

---

## 17. Multiple windows and tabs

[tests/multiwindow.spec.ts](tests/multiwindow.spec.ts)

All tabs belong to a **context**. Start listening for the new page **at the same time as** the click, with `Promise.all`, so the event isn't missed:

```ts
const [child] = await Promise.all([
  context.waitForEvent('page'),                       // 1. start listening
  parent.getByRole('link', { name: 'About Us' }).click(), // 2. trigger
]);
await child.waitForLoadState();
await child.bringToFront();                           // switch to it
console.log(await child.title());
await child.close();
await parent.bringToFront();                          // back to the parent

context.pages();                                      // every open tab
```

---

## 18. Browser context and multiple users

[tests/browserContext.spec.ts](tests/browserContext.spec.ts)

A **browser context** is like a separate incognito window: its own cookies, storage and login, inside the same browser. It's cheap to create, so you can simulate **two users at once**:

```ts
const ctx1 = await browser.newContext();   // user 1
const ctx2 = await browser.newContext();   // user 2
const page1 = await ctx1.newPage();
const page2 = await ctx2.newPage();
// ... both join a chat and message each other ...
await ctx1.close(); await ctx2.close();
```

(This test needs the local chat app running at `http://localhost:3000`.)

**Interview line:** *"Every test gets a new context, so tests are isolated. For multi-user scenarios such as chat, I open two contexts in one browser."*

---

## 19. Local storage and storageState

[tests/localStorage.spec.ts](tests/localStorage.spec.ts)

```ts
await page.goto(url);   // local storage belongs to a website: open it first
await page.evaluate(() => localStorage.setItem('theme', 'dark'));
await page.evaluate(() => localStorage.getItem('theme'));
await page.evaluate(() => localStorage.removeItem('theme'));
await page.evaluate(() => localStorage.clear());

// pass a value from the test into the browser
await page.evaluate((key) => localStorage.getItem(key), 'react-todos');

// set data BEFORE the site's own scripts run
await page.addInitScript((key) => localStorage.setItem(key, '[...]'), 'react-todos');

// save cookies + local storage to a file, then reuse it in a new context
await page.context().storageState({ path: 'state.json' });
const ctx = await browser.newContext({ storageState: 'state.json' });
```

**Interview line:** *"I log in once, save `storageState` to a file, and load it in other tests so they start already logged in. That skips the login screen and makes the suite faster."*

---

## 20. File upload and download

[tests/fileUpload.spec.ts](tests/fileUpload.spec.ts), [tests/filedownload.spec.ts](tests/filedownload.spec.ts)

### Upload

```ts
// <input type="file">: set the files directly
await page.locator('#single-file').setInputFiles('path/to/file.pdf');
await page.locator('#multi-file').setInputFiles(['a.jpg', 'b.pdf']);   // needs the "multiple" attribute
await page.locator('#single-file').setInputFiles([]);                    // clear

// no <input type="file">: catch the file chooser dialog
const [chooser] = await Promise.all([
  page.waitForEvent('filechooser'),
  page.getByRole('button', { name: 'Choose Files' }).click(),
]);
await chooser.setFiles(['a.jpg', 'b.pdf']);
```

### Download

```ts
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('link', { name: 'Images.txt', exact: true }).click(),
]);
expect(await download.failure()).toBeNull();                    // null = success
const path = './downloads/' + download.suggestedFilename();
await download.saveAs(path);
expect(fs.existsSync(path)).toBeTruthy();                       // Node's fs module
console.log(fs.statSync(path).size);                            // size in bytes
```

**Pattern to remember:** downloads, uploads through a file chooser, and new tabs all use **`Promise.all([waitForEvent(...), click()])`**. Start listening first, then trigger.

---

## 21. Basic auth

[tests/basicauth.spec.ts](tests/basicauth.spec.ts)

Basic auth is the **browser's** login popup, not HTML, so there is nothing to locate. Pass the credentials instead:

```ts
test.use({ httpCredentials: { username: 'admin', password: 'admin' } });   // this file only
// or in playwright.config.ts → use: { httpCredentials: {...} }            // every test
```

---

## 22. playwright.config.ts

[playwright.config.ts](playwright.config.ts)

| Setting | My value | Meaning |
|---|---|---|
| `testDir` | `'./tests'` | Where test files are |
| `fullyParallel` | `true` | Tests inside a file can also run in parallel |
| `workers` | `4` | Number of tests running at the same time |
| `retries` | `2` on CI, `0` locally | Re-run failed tests |
| `forbidOnly` | `true` on CI | Fail if a `test.only` is left in the code |
| `reporter` | `html` | Report format |
| `timeout` | `120000` | Max time for one test (default 30 s) |
| `use.headless` | `false` | Show the browser |
| `use.screenshot` | `'on'` | Options: `'off'`, `'on'`, `'only-on-failure'` |
| `use.video` | `'on'` | Options: `'off'`, `'on'`, `'retain-on-failure'`, `'on-first-retry'` |
| `use.trace` | `'on-first-retry'` | Record a trace (timeline, DOM snapshots, network) when a test is retried |
| `projects` | chromium with `channel: 'chrome'` | Which browsers and devices to run on |

- **Projects** let one suite run on several browsers or devices: `devices['Desktop Firefox']`, `devices['iPhone 12']`, `channel: 'msedge'`.
- **Another Chromium browser, such as Opera:** `browserName: 'chromium'` with `launchOptions: { executablePath: '...' }`.
- `use` settings can be overridden **per file** with `test.use({...})`.
- Open a trace with `npx playwright show-trace trace.zip`, or from the HTML report.

---

## 23. Git basics used for this repo

```bash
git init -b main                      # start a repo on branch main
git add .                             # stage everything not listed in .gitignore
git commit -m "message"               # save a snapshot locally
git remote add origin <github-url>    # link the local repo to GitHub
git push -u origin main               # upload; -u remembers the link for future pushes

# day-to-day after that
git add . && git commit -m "what changed" && git push
```

- **`.gitignore`** keeps `node_modules/`, `test-results/`, `playwright-report/` and other generated files out of the repo. Anyone who clones it runs `npm install` and `npx playwright install`.
- **How push works with just a URL:** the URL says *where* to push. *Permission* comes from a saved GitHub token, which a **credential helper** sends automatically. On Windows that's Git Credential Manager, which stores the token in Windows Credential Manager. The `store` helper saves it as **plain text** in `~/.git-credentials`, which is less safe.

---

## 24. Mistakes to avoid

Each of these appears somewhere in my own code:

| Mistake | Fix |
|---|---|
| Missing `await` on an action or locator assertion, e.g. `expect(cb).toBeChecked()`, `child.waitForLoadState()`, `chooser.setFiles(...)` | Always `await` Playwright actions and `expect(locator)` assertions |
| XPath attribute without `@`: `[... and class='x']` | `[... and @class='x']` |
| `waitForTimeout` everywhere | Let auto-wait work, or use `waitFor` / `expect` |
| Adding a listener **after** the click (dialog, download, new page) | Register it first, or use `Promise.all` |
| `toBeDisabled()` on a readonly field | `not.toBeEditable()` |
| `browser.newContext()` without closing it | Ask for the `context` fixture, or call `await ctx.close()` |
| Hard-coded absolute file paths in upload tests | Keep test files in the project, e.g. `tests/data/`, and use relative paths |
| `toHaveValue('India')` on a select | `toHaveValue` checks the option's **value** attribute (`'in'`), not its text |
| `allInnerTexts()` / `allTextContents()` right after `goto`, getting `[]` | They don't wait. Wait for the first element first, or use `expect(locator).toHaveText([...])` |
| Comparing `textContent()` output exactly and failing on spaces | `.trim()` it, use `innerText()`, or assert with `toHaveText()` |

---

## 25. Rapid-fire interview round

| Question | Short answer |
|---|---|
| What is a locator? | A lazy, auto-waiting way to find elements. It searches again on every action |
| Best locator? | `getByRole`: user-facing and stable |
| What is auto-waiting? | Before acting, Playwright waits for the element to be attached, visible, stable, enabled and not covered |
| `fill` vs `pressSequentially`? | `fill` sets the value at once; `pressSequentially` types key by key |
| `textContent` vs `innerText`? | Raw DOM text including hidden text vs visible text only |
| Hard vs soft assertion? | Hard stops the test; soft records the failure and continues |
| Default timeouts? | Test 30 s, expect 5 s, action and navigation no limit |
| How to handle an alert? | `page.on('dialog', d => d.accept())` before the click |
| How to handle a random popup? | `page.addLocatorHandler(locator, handler)` |
| How to handle an iframe? | `page.frameLocator(selector)`, then normal locators |
| How to handle a new tab? | `Promise.all([context.waitForEvent('page'), click()])` |
| How to download a file? | `Promise.all([page.waitForEvent('download'), click()])`, then `saveAs` |
| How to upload a file? | `setInputFiles` on `<input type=file>`, otherwise the `filechooser` event |
| Browser vs context vs page? | Browser = app; context = isolated incognito session; page = tab |
| Simulate two users? | Two `browser.newContext()` calls in one browser |
| Skip login in every test? | Save `storageState` once and reuse it |
| What is a fixture? | Setup/teardown Playwright gives a test by name (`page`, `context`...) |
| Custom fixture? | `test.extend({ name: async ({ page }, use) => { setup; await use(x); teardown } })` |
| XPath in shadow DOM? | Not supported. Use `getBy...` or CSS; a closed shadow DOM can't be automated |
| XPath for SVG? | `//*[local-name()='svg']` |
| Read `::before` content? | `page.evaluate` + `getComputedStyle(el, '::before')` |
| Basic auth? | `httpCredentials` in `test.use` or the config |
| Pagination? | Loop: search the page → if not found, click Next → stop when Next is disabled |
| Run on many browsers? | `projects` in `playwright.config.ts` |
| Debug a failed CI test? | Trace viewer (`trace: 'on-first-retry'`), screenshots, video, HTML report |
| `test.only` / `test.skip`? | Run only this test / skip it. `forbidOnly` blocks a leftover `only` on CI |
| AAA pattern? | Arrange → Act → Assert |
