import{test, expect} from '@playwright/test';
const testdata = JSON.parse(JSON.stringify(require("../testdata.json")));


test('wait for load state', async ({page}) => {
    await page.goto(testdata.website);
    page.locator("#inputUsername").fill(testdata.username);
    page.locator("//input[@name='inputPassword']").fill(testdata.password);
    page.locator("//button[text()='Sign In']").click();

});