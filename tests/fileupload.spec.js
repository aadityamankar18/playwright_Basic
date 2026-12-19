import {test, expect} from '@playwright/test';

test('File Upload', async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.locator("#file-upload").setInputFiles("C:\\Users\\aadit\\Downloads\\AM_Photo.jpg");
    await page.locator(".button").click();

    await page.waitForTimeout(2000);

    await expect(page.locator("#uploaded-files")).toContainText("AM_Photo.jpg");




  
    
});