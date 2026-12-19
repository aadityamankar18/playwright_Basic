import {test, expect} from '@playwright/test';

test.slow('Dropdowns', async ({page}) =>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.locator("//select[@id='dropdown-class-example']").selectOption("option3");
    await page.waitForTimeout(2000);
    await page.locator("//select[@id='dropdown-class-example']").selectOption({label:"Option2"});
    await page.waitForTimeout(2000);
    await page.locator("//select[@id='dropdown-class-example']").selectOption({value:"option1"});
    await page.waitForTimeout(2000);
    await page.locator("//select[@id='dropdown-class-example']").selectOption({index:2});
    await page.waitForTimeout(2000);

    /* const textContent = await page.locator("//select[@id='dropdown-class-example']").textContent();
    console.log("Current dropdown values: " + textContent);

    await expect(textContent.includes("Option2")).toBeTruthy();
    */

    let state =await page.$("//select[@id='dropdown-class-example']")

    let allElements = await state.$$("option");

    let dropdownstatus = false;

    for(let i=0; i<allElements.length;i++){
        let element = allElements[i];
        let value = await element.textContent();
        console.log("Dropdown values: " + value);


        if(value.includes("Option2")){
            dropdownstatus = true;
            break;
        }
            
    }
    await expect(dropdownstatus).toBeTruthy(); 


    await page.locator("#checkBoxOption1").click();
    await page.locator("#checkBoxOption2").click();

    await page.locator("//input[@value='radio3']").click();
    await page.waitForTimeout(2000);
});


test("dropdowns" , async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2");
    //await page.locator("(//span[@class='checkmark'])[2]").click();     //or use nth(1)   or last()
    await page.locator("(//span[@class='checkmark'])").last().click();
    await page.locator("#okayBtn").click();

    const selectdropdown = await page.locator("select.form-control");
    await selectdropdown.selectOption("consult");
    await expect(selectdropdown).toHaveValue('consult');

    await expect(page.locator("(//span[@class='checkmark'])").last()).toBeChecked();

    await page.waitForTimeout(2000);

    await page.locator("#terms").click();   //checkbox
    await page.locator("input.btn-md").click();  //button

    await expect(page).toHaveURL(/angularpractice/);

});