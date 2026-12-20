import {test, expect} from '@playwright/test';

test("API get call", async ({page, request}) => {
    const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1");

    console.log(resp);


});