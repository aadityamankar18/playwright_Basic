import { test, expect } from '@playwright/test';

test.skip('Keyboard Actions', async ({page}) => {
    await page.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_7hz2t19t5c_e&adgrpid=155259815513&hvpone=&hvptwo=&hvadid=831286012769&hvpos=&hvnetw=g&hvrand=10556671355328599740&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9146467&hvtargid=kwd-10573980&hvcampaign=20577402623&hydadcr=14453_2486916&mcid=4c22dcdee2bf3a71b0b832c5c4ba9c17&hvocijid=10556671355328599740--&hvexpln=nav&gad_source=1");
    await page.locator("#twotabsearchtextbox").fill("iphone 14 pro max"); 
    await page.keyboard.press("Enter");
    
    await page.waitForTimeout(2000);

    await page.locator("#twotabsearchtextbox").click();
    await page.keyboard.down("Control");
    await page.keyboard.press("A");
    await page.keyboard.up("Control");
    await page.keyboard.press("Backspace");

    await page.waitForTimeout(1000);

    await page.locator("#twotabsearchtextbox").fill("samsung washing machine"); 
    await page.keyboard.press("Enter");

    await page.waitForTimeout(2000);

});