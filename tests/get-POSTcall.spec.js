import {test, expect} from '@playwright/test';


test('Post call example with token', async ({request}) => {


    const authData = {
                        "username" : "admin",
                        "password" : "password123"
                    };


    const response = await request.post("https://restful-booker.herokuapp.com/auth",
        {headers: {"Content-Type":"application/json"},
        data:authData});

    console.log(response.status());
    const respData = await response.json();
    console.log(respData);

    expect(respData.token).not.toBeNull();
});

test('Post call example with token and Booking Id', async ({request}) => {


    const bookingData = {
                    "firstname" : "Aadi",
                    "lastname" : "M",
                    "totalprice" : 1214,
                    "depositpaid" : true,
                    "bookingdates" : {
                    "checkin" : "2026-12-26",
                    "checkout" : "2016-12-27"
                    },
                    "additionalneeds" : "Breakfast, Lunch, Dinner"
                };


    const response = await request.post("https://restful-booker.herokuapp.com/booking",
        {headers: {"Content-Type":"application/json"},
        data:bookingData});

    console.log(response.status());
    const respData = await response.json();
    console.log(respData);

    expect(respData.bookingid).not.toBeNull();
    expect(respData.booking.firstname).toBe(bookingData.firstname);
    expect(respData.booking.lastname).toBe(bookingData.lastname);
    expect(respData.booking.totalprice).toBe(bookingData.totalprice);
});