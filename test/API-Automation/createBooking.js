/**
 * Test Suite: Create Booking API
 * POST /booking - Creates a new booking in the system
 * 
 * API Documentation Example:
 * curl -X POST \
 *   https://restful-booker.herokuapp.com/booking \
 *   -H 'Content-Type: application/json' \
 *   -d '{
 *     "firstname" : "Jim",
 *     "lastname" : "Brown",
 *     "totalprice" : 111,
 *     "depositpaid" : true,
 *     "bookingdates" : {
 *         "checkin" : "2018-01-01",
 *         "checkout" : "2019-01-01"
 *     },
 *     "additionalneeds" : "Breakfast"
 *   }'
 * 
 * Response Structure (Success 200):
 * {
 *   "bookingid": Number,        // ID for newly created booking
 *   "booking": {
 *     "firstname": String,      // Firstname for the guest who made the booking
 *     "lastname": String,       // Lastname for the guest who made the booking
 *     "totalprice": Number,     // The total price for the booking
 *     "depositpaid": Boolean,   // Whether the deposit has been paid or not
 *     "bookingdates": {
 *       "checkin": Date,        // Date the guest is checking in
 *       "checkout": Date       // Date the guest is checking out
 *     },
 *     "additionalneeds": String // Any other needs the guest has
 *   }
 * }
 */

const { BASE_URL } = require('./authHelper');
const { makeRequest } = require('./httpHelper');

describe('Restful-Booker API - Create Booking', () => {
    
    it('TC-API-007: Should create a new booking successfully', async () => {
        const bookingData = {
            firstname: 'John',
            lastname: 'Doe',
            totalprice: 500,
            depositpaid: true,
            bookingdates: {
                checkin: '2024-01-01',
                checkout: '2024-01-05'
            },
            additionalneeds: 'Breakfast'
        };

        console.log('Creating booking with data:', JSON.stringify(bookingData, null, 2));

        const response = await makeRequest({
            method: 'POST',
            url: `${BASE_URL}/booking`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: bookingData
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify Status Code
        expect(response.statusCode).toBe(200);
        console.log('✓ Status code is 200 (Success)');

        // Assertions - Verify Response Structure: bookingid (Number)
        expect(response.body).toHaveProperty('bookingid');
        expect(typeof response.body.bookingid).toBe('number');
        expect(response.body.bookingid).toBeGreaterThan(0);
        console.log(`✓ bookingid (Number): ${response.body.bookingid}`);

        // Assertions - Verify Response Structure: booking (Object)
        expect(response.body).toHaveProperty('booking');
        expect(typeof response.body.booking).toBe('object');
        console.log('✓ booking (Object): present');

        // Assertions - Verify booking.firstname (String)
        expect(response.body.booking).toHaveProperty('firstname');
        expect(typeof response.body.booking.firstname).toBe('string');
        expect(response.body.booking.firstname).toBe(bookingData.firstname);
        console.log(`✓ firstname (String): "${response.body.booking.firstname}"`);

        // Assertions - Verify booking.lastname (String)
        expect(response.body.booking).toHaveProperty('lastname');
        expect(typeof response.body.booking.lastname).toBe('string');
        expect(response.body.booking.lastname).toBe(bookingData.lastname);
        console.log(`✓ lastname (String): "${response.body.booking.lastname}"`);

        // Assertions - Verify booking.totalprice (Number)
        expect(response.body.booking).toHaveProperty('totalprice');
        expect(typeof response.body.booking.totalprice).toBe('number');
        expect(response.body.booking.totalprice).toBe(bookingData.totalprice);
        console.log(`✓ totalprice (Number): ${response.body.booking.totalprice}`);

        // Assertions - Verify booking.depositpaid (Boolean)
        expect(response.body.booking).toHaveProperty('depositpaid');
        expect(typeof response.body.booking.depositpaid).toBe('boolean');
        expect(response.body.booking.depositpaid).toBe(bookingData.depositpaid);
        console.log(`✓ depositpaid (Boolean): ${response.body.booking.depositpaid}`);

        // Assertions - Verify booking.bookingdates (Object)
        expect(response.body.booking).toHaveProperty('bookingdates');
        expect(typeof response.body.booking.bookingdates).toBe('object');
        console.log('✓ bookingdates (Object): present');

        // Assertions - Verify booking.bookingdates.checkin (Date/String)
        expect(response.body.booking.bookingdates).toHaveProperty('checkin');
        expect(typeof response.body.booking.bookingdates.checkin).toBe('string');
        expect(response.body.booking.bookingdates.checkin).toBe(bookingData.bookingdates.checkin);
        console.log(`✓ checkin (Date): "${response.body.booking.bookingdates.checkin}"`);

        // Assertions - Verify booking.bookingdates.checkout (Date/String)
        expect(response.body.booking.bookingdates).toHaveProperty('checkout');
        expect(typeof response.body.booking.bookingdates.checkout).toBe('string');
        expect(response.body.booking.bookingdates.checkout).toBe(bookingData.bookingdates.checkout);
        console.log(`✓ checkout (Date): "${response.body.booking.bookingdates.checkout}"`);

        // Assertions - Verify booking.additionalneeds (String)
        expect(response.body.booking).toHaveProperty('additionalneeds');
        expect(typeof response.body.booking.additionalneeds).toBe('string');
        expect(response.body.booking.additionalneeds).toBe(bookingData.additionalneeds);
        console.log(`✓ additionalneeds (String): "${response.body.booking.additionalneeds}"`);

        console.log('\n✓ Booking created successfully with all fields validated');
        console.log(`✓ Booking ID: ${response.body.bookingid}`);
        
        // Store booking ID for use in other tests
        global.bookingId = response.body.bookingid;
    });

    it('TC-API-008: Should create booking with minimum required fields', async () => {
        const bookingData = {
            firstname: 'Jane',
            lastname: 'Smith',
            totalprice: 300,
            depositpaid: false,
            bookingdates: {
                checkin: '2024-02-01',
                checkout: '2024-02-03'
            }
        };

        console.log('Creating booking with minimum fields:', JSON.stringify(bookingData, null, 2));

        const response = await makeRequest({
            method: 'POST',
            url: `${BASE_URL}/booking`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: bookingData
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify Status Code
        expect(response.statusCode).toBe(200);

        // Assertions - Verify Response Structure matches API documentation
        expect(response.body).toHaveProperty('bookingid');
        expect(typeof response.body.bookingid).toBe('number');
        expect(response.body.bookingid).toBeGreaterThan(0);

        expect(response.body).toHaveProperty('booking');
        expect(typeof response.body.booking).toBe('object');

        // Verify all required fields with correct data types
        expect(response.body.booking).toHaveProperty('firstname');
        expect(typeof response.body.booking.firstname).toBe('string');
        expect(response.body.booking.firstname).toBe(bookingData.firstname);

        expect(response.body.booking).toHaveProperty('lastname');
        expect(typeof response.body.booking.lastname).toBe('string');
        expect(response.body.booking.lastname).toBe(bookingData.lastname);

        expect(response.body.booking).toHaveProperty('totalprice');
        expect(typeof response.body.booking.totalprice).toBe('number');
        expect(response.body.booking.totalprice).toBe(bookingData.totalprice);

        expect(response.body.booking).toHaveProperty('depositpaid');
        expect(typeof response.body.booking.depositpaid).toBe('boolean');
        expect(response.body.booking.depositpaid).toBe(bookingData.depositpaid);

        expect(response.body.booking).toHaveProperty('bookingdates');
        expect(typeof response.body.booking.bookingdates).toBe('object');
        expect(response.body.booking.bookingdates).toHaveProperty('checkin');
        expect(response.body.booking.bookingdates).toHaveProperty('checkout');
        expect(typeof response.body.booking.bookingdates.checkin).toBe('string');
        expect(typeof response.body.booking.bookingdates.checkout).toBe('string');

        console.log('✓ Booking created with minimum fields. ID:', response.body.bookingid);
        console.log('✓ All response fields match API documentation structure');
    });

    it('TC-API-009: Should create booking using API documentation example', async () => {
        // Using the exact example from API documentation
        // curl -X POST https://restful-booker.herokuapp.com/booking
        const bookingData = {
            firstname: 'Jim',
            lastname: 'Brown',
            totalprice: 111,
            depositpaid: true,
            bookingdates: {
                checkin: '2018-01-01',
                checkout: '2019-01-01'
            },
            additionalneeds: 'Breakfast'
        };

        console.log('Creating booking using API documentation example:');
        console.log('Request Data:', JSON.stringify(bookingData, null, 2));

        const response = await makeRequest({
            method: 'POST',
            url: `${BASE_URL}/booking`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: bookingData
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify Status Code
        expect(response.statusCode).toBe(200);
        console.log('✓ Status code is 200 (Success)');

        // Assertions - Verify Response Structure matches API documentation
        expect(response.body).toHaveProperty('bookingid');
        expect(typeof response.body.bookingid).toBe('number');
        expect(response.body.bookingid).toBeGreaterThan(0);
        console.log(`✓ bookingid (Number): ${response.body.bookingid}`);

        expect(response.body).toHaveProperty('booking');
        expect(typeof response.body.booking).toBe('object');

        // Verify all fields match the request data
        expect(response.body.booking).toHaveProperty('firstname');
        expect(response.body.booking.firstname).toBe('Jim');
        expect(response.body.booking).toHaveProperty('lastname');
        expect(response.body.booking.lastname).toBe('Brown');
        expect(response.body.booking).toHaveProperty('totalprice');
        expect(response.body.booking.totalprice).toBe(111);
        expect(response.body.booking).toHaveProperty('depositpaid');
        expect(response.body.booking.depositpaid).toBe(true);
        expect(response.body.booking).toHaveProperty('bookingdates');
        expect(response.body.booking.bookingdates.checkin).toBe('2018-01-01');
        expect(response.body.booking.bookingdates.checkout).toBe('2019-01-01');
        expect(response.body.booking).toHaveProperty('additionalneeds');
        expect(response.body.booking.additionalneeds).toBe('Breakfast');

        console.log('✓ Booking created successfully using API documentation example');
        console.log(`✓ Booking ID: ${response.body.bookingid}`);
        console.log('✓ All response fields match the request data exactly');
    });

    it('TC-API-010: Should return error for invalid booking data', async () => {
        const invalidBookingData = {
            firstname: '', // Empty firstname should cause error
            lastname: 'Test',
            totalprice: 100
        };

        console.log('Attempting to create booking with invalid data:', JSON.stringify(invalidBookingData, null, 2));

        const response = await makeRequest({
            method: 'POST',
            url: `${BASE_URL}/booking`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: invalidBookingData
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // The API might return 400 or 500 for invalid data
        expect([400, 500]).toContain(response.statusCode);
        console.log('✓ Invalid booking data handled correctly');
    });
});

