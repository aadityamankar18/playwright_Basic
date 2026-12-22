import {test, expect} from '@playwright/test';

test("Test GET API", async ({request}) => {
    const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    const respStatus = await resp.status();
    const respStatusText = await resp.statusText();
    const respBody = await resp.body();
    const respjson = await resp.json();
    const resphead = await resp.headers();
    const respheadersasArray = await resp.headersArray();
    
    //console.log(resp);
    console.log("Status is: " + respStatus);
    console.log("Status Text is: " + respStatusText);
    //console.log(respBody);
    //console.log(respjson);
    //console.log(resphead);
    //console.log(respheadersasArray);

    expect(respStatus).toBe(200);
    expect(respStatusText).toBe("OK");
    expect(respjson).toHaveProperty("userId", 1);
    expect(respjson).toHaveProperty("id", 1);
    expect(respjson.title).toContain("sunt aut facere repellat");

});