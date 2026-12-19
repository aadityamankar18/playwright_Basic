import {test, expect} from '@playwright/test';

//npx playwright test tests/verifyerrormsg.spec.js --headed   f

test("error login", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const viewport = page.viewportSize();
    console.log(viewport ? `width is: ${viewport.width}, height is: ${viewport.height}` : "viewport is not set");

    //login with valid credentials
    await page.locator("input[name='username']").fill("Admin", {delay: 100});
    await page.locator("input[name='password']").fill("admin456", {delay: 100});    //error password
    await page.getByRole('button', {name: 'Login'}).click();

    const errormsg = await page.locator("//p[contains(@class,'alert-content-text')]").textContent();

    await   console.log("Error message is: " + errormsg);
    await expect(errormsg).toBe("Invalid credentials");

    await expect(errormsg.includes("Invalid credentials")).toBeTruthy();
    await expect(errormsg==="Invalid credentials").toBeTruthy();


});