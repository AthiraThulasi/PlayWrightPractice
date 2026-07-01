import {test,expect} from '@playwright/test'; // Every Playwright test file must start with this line

test('Learning Locators', async ({ page }) => {
    await page.goto('')
    const headingLocator = await page.getByRole("heading",{name: 'Playwright Locator Practice App',exact:true})
    console.log(await headingLocator.textContent())

});