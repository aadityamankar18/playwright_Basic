import {test, expect} from '@playwright/test';

test('Tab Handling', async ({browser}) =>{
    
    const context = await browser.newContext();
    const page = await context.newPage();

    page.goto("https://the-internet.herokuapp.com/windows");

    await page.locator("//h3[text()='Opening a new window']").isVisible();
    const msg = await page.locator("//h3[text()='Opening a new window']").textContent();
    await   console.log("Message is: " + msg);

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("//a[text()='Click Here']").click(), 
    ]);

    await expect(newPage.locator("//h3[text()='New Window']")).toBeVisible();
    await newPage.waitForTimeout(2000);
    await newPage.close();

    const msgsame = await page.locator("//h3[text()='Opening a new window']").textContent();  
    await   console.log("Message is: " + msgsame);
    await page.waitForTimeout(2000);
});


test("child window handling", async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const documentLink = await page.locator(".blinkingText").first();
    await documentLink.click();

    const [newPage] = await Promise.all([
        await context.waitForEvent('page'),
    ]); 

    await newPage.waitForTimeout(2000);


    const emailID = await newPage.getByText("mentor@rahulshettyacademy.com").textContent();
    console.log("emailID is : " + emailID);

    const email = emailID.split(".")[0].split("@")[1];

    console.log("Email is: " + email)

    await page.getByRole('textbox', { name: 'Username:' }).fill(email);
    await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');
    await page.locator('span').nth(4).click();
    await page.getByRole('radio', { name: 'User' }).check();
    await page.getByRole('button', { name: 'Okay' }).click();
    await page.getByRole('combobox').selectOption('consult');
    await page.getByRole('checkbox', { name: 'I Agree to the terms and'}).check();

    await newPage.close();

    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'Sign In' }).click();

});