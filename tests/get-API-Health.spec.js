import {test, expect} from '@playwright/test';


test('Check API Health', async ({request}) => {

    test.setTimeout(0)
   

    while(true){
        const start = Date.now();
        const resp = await request.get("https://restful-booker.herokuapp.com/ping");

        const end = Date.now();
        const duration = end - start;

        if(duration>2000){
            throw new Error("total duration of the response: " + duration);
        } else {
            console.log("total duration of the response: " + duration);
        }

        
        const status = resp.status();
        console.log('Response code from API is ' + status);

        expect(status).toBe(201);
    }
    

 
});

