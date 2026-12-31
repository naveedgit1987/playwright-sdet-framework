import { test, expect } from '@playwright/test';


test('get booking gets 200', async ({ page }) => {

  const response = await page.request.get('https://www.saucedemo.com/');
  expect(response.status()).toBe(200);
});


test('POST create booking returns 200', async ({ request }) => {
const response = await request.post('https://restful-booker.herokuapp.com/booking', {
data: {
firstname: 'Naveed',
lastname: 'Ahmed',
totalprice: 111,
depositpaid: true,
bookingdates: {
checkin: '2027-01-01',
checkout: '2027-01-02',
},
additionalneeds: 'Breakfast',
},
});

expect(response.status()).toBe(200);

const body = await response.json();
expect(body.booking.firstname).toBe('Naveed');
expect(body.booking.lastname).toBe('Ahmed');
});