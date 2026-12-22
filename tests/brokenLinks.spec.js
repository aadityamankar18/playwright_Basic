const { test, expect } = require('@playwright/test');

test('Check broken links', async ({ page, request }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#');

    const links = await page.locator('a[href]:not([href^="#"])')
        .evaluateAll(elements => elements.map(e => e.href));

    let brokenLinks = [];

    for (const url of links) {

        if (!url.startsWith('http')) continue;

        try {
            const response = await request.get(url);

            if (!response.ok()) {
                brokenLinks.push(url);
            }

            console.log(response.status(), url);

        } catch {
            brokenLinks.push(url);
            console.log('Unreachable:', url);
        }
    }

    console.log('Broken links:', brokenLinks);
    console.log('Total broken links:', brokenLinks.length);

    expect(brokenLinks).toHaveLength(3);
});