import {test, expect} from '@playwright/test';

test.use({viewport: {width: 1536, height: 776}});

test('Login Page', async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    console.log("width is: " + await page.viewportSize().width);
    console.log("height is: " + await page.viewportSize().height);

    //login with valid credentials
    await page.locator("input[name='username']").fill("Admin", {delay: 100});
    await page.locator("input[name='password']").fill("admin123", {delay: 100});
    await page.getByRole('button', {name: 'Login'}).click();

    await page.waitForTimeout(2000);
    await expect(page).toHaveTitle("OrangeHRM");
    await expect(page).toHaveURL(/dashboard/);

    //logout
    await page.locator(".oxd-userdropdown-img").click();
    await page.getByText('Logout').click();

    expect(page).toHaveURL(/login/);
    await page.waitForLoadState('networkidle');


 

});