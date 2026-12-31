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


test ('POST auth then Delete, async', async ({ request }) => {
  const authResponse = await request.post('https://restful-booker.herokuapp.com/auth', {
    data: {
      username: 'admin',
      password: 'password123',
    },
  });

  expect(authResponse.status()).toBe(200);

  const authBody = await authResponse.json();
  const token = authBody.token;

  const createBookingResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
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

  expect(createBookingResponse.status()).toBe(200);

  const createBookingBody = await createBookingResponse.json();
  const bookingId = createBookingBody.bookingid;

  const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: {
      'Cookie': `token=${token}`,
    },
  });

  expect(deleteResponse.status()).toBe(201);
});         