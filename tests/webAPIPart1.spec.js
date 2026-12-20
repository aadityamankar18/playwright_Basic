const { test, expect, request } = require("@playwright/test");
const { webAPIPart1ObjectRepository } = require("../pages/webAPIPart1");

const loginPayload = {
    userEmail: "aadityamankar18@gmail.com",
    userPassword: "Pass@123"
};
let token;

// Get auth token once before all tests
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post(
        "https://rahulshettyacademy.com/api/ecom/auth/login",
        { data: loginPayload }
    );
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponsejson = await loginResponse.json();
    token = loginResponsejson.token;
    console.log("Token: " + token);
});

test('API Testing - E2E Order Flow', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const repo = new webAPIPart1ObjectRepository(page);
    const productName = "ZARA COAT 3";

    // Inject token into localStorage
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await repo.gotoClient();

    // Verify products
    console.log(await repo.cardTitles.first().textContent());
    const allTitles = await repo.cardTitles.allTextContents();
    await page.waitForLoadState('networkidle');
    console.log(allTitles);

    // Add product to cart
    const count = await repo.products.count();
    for (let i = 0; i < count; ++i) {
        if ((await repo.products.nth(i).locator('b').textContent()).trim() === productName) {
            await repo.products.nth(i).locator('button:has-text("Add To Cart")').click();
            break;
        }
    }

    // Cart verification
    await repo.cartLink.click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible();

    // Checkout
    await repo.checkoutButton.click();
    await repo.checkoutInput2.fill("123");
    await repo.checkoutInput3.fill("Aaditya Mankar");
    await repo.countryInput.type("Ind");
    await repo.dropDown.waitFor();

    const optionsCount = await repo.dropDown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
        const text = (await repo.dropDown.locator("button").nth(i).textContent()).trim();
        if (text === "India") {
            await repo.dropDown.locator("button").nth(i).click();
            break;
        }
    }

    expect(await repo.shippingInfoText.first()).toHaveText(repo.email);
    await repo.placeOrderBtn.click();

    // Order confirmation
    expect(await repo.thankYouText).toHaveText(" Thankyou for the order. ");
    const printOrderID = await repo.orderID.textContent();
    console.log("Order ID: " + printOrderID);

    // Verify in orders list
    await repo.ordersBtn.click();
    await expect(repo.rows.first()).toBeVisible();

    const rows = await repo.rows.count();
    for (let i = 0; i < rows; ++i) {
        const rowOrderID = await repo.rows.nth(i).locator("th").textContent();
        console.log("Row Order ID: " + rowOrderID);
        if (rowOrderID && printOrderID.includes(rowOrderID.trim())) {
            await repo.rows.nth(i).locator("button").first().click();
            break;
        }
    }

    // Verify order details
    await expect(repo.summaryID).toBeVisible();
    const orderIDDetails = await repo.summaryID.textContent();
    console.log("Order ID details: " + orderIDDetails);
    expect(printOrderID.includes(orderIDDetails)).toBeTruthy();
});