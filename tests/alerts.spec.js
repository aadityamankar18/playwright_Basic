import {test, expect} from '@playwright/test';

const URL = 'https://the-internet.herokuapp.com/javascript_alerts';

test.describe('JavaScript Alerts', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(URL);
    });

    test('Handle Alert', async ({page}) => {
        page.once('dialog', async dialog => {
            console.log("Alert Text is: " + dialog.message());
            await dialog.accept();
        });

        await page.locator("//button[text()='Click for JS Alert']").click();
        await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");

        const result = await page.locator("//p[@id='result']").textContent();
        console.log(result);
    });

    test('Handle Confirm Alert', async ({page}) => {
        page.once('dialog', async dialog => {
            console.log("Alert Text is: " + dialog.message());
            await dialog.dismiss();
        });

        await page.locator("//button[text()='Click for JS Confirm']").click();
        await expect(page.locator("#result")).toHaveText("You clicked: Cancel");

        const result = await page.locator("//p[@id='result']").textContent();
        console.log(result);
    });

    test('Handle Prompt Alert', async ({page}) => {
        page.once('dialog', async dialog => {
            console.log("Alert Text is: " + dialog.message());
            await dialog.accept("Aaditya");
        });

        await page.locator("//button[text()='Click for JS Prompt']").click();
        await expect(page.locator("#result")).toHaveText("You entered: Aaditya");

        const result = await page.locator("//p[@id='result']").textContent();
        console.log(result);
    });
});