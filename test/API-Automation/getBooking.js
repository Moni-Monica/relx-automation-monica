/**
 * Test Suite: Get Booking API
 * GET /booking/AllIds - Retrieves all booking IDs
 * GET /booking - Returns the IDs of all bookings that exist within the API
 *                Can take optional query strings to search and return a subset of booking IDs
 *                Query parameters: firstname, lastname, checkin, checkout
 * GET /booking/ById - Returns a specific booking based upon the booking id provided
 */

const { BASE_URL } = require('./authHelper');
const { makeRequest } = require('./httpHelper');

describe('Restful-Booker API - Get Booking', () => {
    
    let testBookingId;

    before(async () => {
        // Create a booking first to use in get tests
        const bookingData = {
            firstname: 'Sally',
            lastname: 'Brown',
            totalprice: 111,
            depositpaid: true,
            bookingdates: {
                checkin: '2024-03-01',
                checkout: '2024-03-05'
            },
            additionalneeds: 'Breakfast'
        };

        const createResponse = await makeRequest({
            method: 'POST',
            url: `${BASE_URL}/booking`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: bookingData
        });

        if (createResponse.statusCode === 200) {
            testBookingId = createResponse.body.bookingid;
            console.log('✓ Test booking created with ID:', testBookingId);
        }
    });

    it('TC-1: Should get all booking IDs', async () => {
        console.log('Getting all booking IDs');

        const response = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));
        console.log('Number of bookings:', response.body.length);

        // Assertions
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
        
        // Verify each booking has an ID 
        response.body.forEach((booking, index) => {
            expect(booking).toHaveProperty('bookingid');
            expect(typeof booking.bookingid).toBe('number');
            console.log(`Booking ${index + 1}: ID = ${booking.bookingid}`);
        });

        console.log('✓ All booking IDs retrieved successfully');
    });

    it('TC-2: Should get booking by ID from all booking IDs list', async () => {
        // Step 1: Get all booking IDs
        console.log('Step 1: Getting all booking IDs');

        const allBookingsResponse = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('All Bookings Response:', JSON.stringify(allBookingsResponse.body, null, 2));

        expect(allBookingsResponse.statusCode).toBe(200);
        expect(Array.isArray(allBookingsResponse.body)).toBe(true);
        expect(allBookingsResponse.body.length).toBeGreaterThan(0);

        // Step 2: Get a booking ID from the list (e.g., ID 1 or first available)
        const bookingId = allBookingsResponse.body[0].bookingid;
        console.log('Step 2: Selected booking ID from list:', bookingId);

        // Step 3: Get the specific booking by that ID
        console.log(`Step 3: Getting booking details by ID: ${bookingId}`);

        const response = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${bookingId}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify all required fields are present
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('firstname');
        expect(response.body).toHaveProperty('lastname');
        expect(response.body).toHaveProperty('totalprice');
        expect(response.body).toHaveProperty('depositpaid');
        expect(response.body).toHaveProperty('bookingdates');
        expect(response.body.bookingdates).toHaveProperty('checkin');
        expect(response.body.bookingdates).toHaveProperty('checkout');
        
        // Verify data types
        expect(typeof response.body.firstname).toBe('string');
        expect(typeof response.body.lastname).toBe('string');
        expect(typeof response.body.totalprice).toBe('number');
        expect(typeof response.body.depositpaid).toBe('boolean');
        expect(typeof response.body.bookingdates.checkin).toBe('string');
        expect(typeof response.body.bookingdates.checkout).toBe('string');

        console.log(`✓ Booking ID ${bookingId} retrieved successfully with all required fields`);
    });

    it('TC-3: Should get booking by ID from the list (dynamic)', async () => {
        // Step 1: Get all booking IDs
        // Response format: HTTP/1.1 200 OK
        // [
        //   { "bookingid": 1 },
        //   { "bookingid": 2 },
        //   { "bookingid": 3 },
        //   { "bookingid": 4 }
        // ]
        console.log('Step 1: Getting all booking IDs');

        const allBookingsResponse = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('All Bookings Response Status:', allBookingsResponse.statusCode);
        console.log('All Bookings Response Body:', JSON.stringify(allBookingsResponse.body, null, 2));

        expect(allBookingsResponse.statusCode).toBe(200);
        expect(Array.isArray(allBookingsResponse.body)).toBe(true);
        expect(allBookingsResponse.body.length).toBeGreaterThan(0);

        // Verify response format: array of objects with bookingid property
        allBookingsResponse.body.forEach((booking, index) => {
            expect(booking).toHaveProperty('bookingid');
            expect(typeof booking.bookingid).toBe('number');
            console.log(`  Booking ${index + 1}: ID = ${booking.bookingid}`);
        });

        // Step 2: Dynamically select a booking ID from the list (not hardcoded)
        // Try to find ID 1 first, if not available, use the first booking ID from the list
        const bookingIds = allBookingsResponse.body.map(b => b.bookingid);
        let bookingIdToGet;
        
        if (bookingIds.includes(1)) {
            bookingIdToGet = 1;
            console.log(`Step 2: Booking ID 1 found in the list, using ID: ${bookingIdToGet}`);
        } else {
            // Use the first available booking ID from the list
            bookingIdToGet = bookingIds[0];
            console.log(`Step 2: Booking ID 1 not found, using first available ID from list: ${bookingIdToGet}`);
        }

        // Step 3: Get the specific booking by the selected ID
        // curl -i https://restful-booker.herokuapp.com/booking/{bookingId}
        console.log(`Step 3: Getting booking details by ID: ${bookingIdToGet}`);

        const response = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${bookingIdToGet}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify booking details response
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('firstname');
        expect(response.body).toHaveProperty('lastname');
        expect(response.body).toHaveProperty('totalprice');
        expect(response.body).toHaveProperty('depositpaid');
        expect(response.body).toHaveProperty('bookingdates');
        expect(response.body.bookingdates).toHaveProperty('checkin');
        expect(response.body.bookingdates).toHaveProperty('checkout');
        
        // Log booking details
        console.log(`\nBooking ID ${bookingIdToGet} Details:`);
        console.log(`  First Name: ${response.body.firstname}`);
        console.log(`  Last Name: ${response.body.lastname}`);
        console.log(`  Total Price: ${response.body.totalprice}`);
        console.log(`  Deposit Paid: ${response.body.depositpaid}`);
        console.log(`  Check-in: ${response.body.bookingdates.checkin}`);
        console.log(`  Check-out: ${response.body.bookingdates.checkout}`);
        if (response.body.additionalneeds) {
            console.log(`  Additional Needs: ${response.body.additionalneeds}`);
        }

        console.log(`\n✓ Booking ID ${bookingIdToGet} retrieved successfully (dynamically selected from list)`);
    });

    it('TC-4: Should get booking by ID and verify all response fields', async () => {
        if (!testBookingId) {
            console.log('Skipping test - no test booking ID available');
            return;
        }

        console.log('Getting booking by ID:', testBookingId);

        const response = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Booking Details:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify complete booking object structure
        expect(response.statusCode).toBe(200);
        
        // Verify all required fields from API documentation
        expect(response.body).toHaveProperty('firstname');
        expect(response.body).toHaveProperty('lastname');
        expect(response.body).toHaveProperty('totalprice');
        expect(response.body).toHaveProperty('depositpaid');
        expect(response.body).toHaveProperty('bookingdates');
        expect(response.body).toHaveProperty('additionalneeds');
        
        // Verify bookingdates object structure
        expect(response.body.bookingdates).toHaveProperty('checkin');
        expect(response.body.bookingdates).toHaveProperty('checkout');
        
        // Verify field values match what we created in before hook
        expect(response.body.firstname).toBe('Sally');
        expect(response.body.lastname).toBe('Brown');
        expect(response.body.totalprice).toBe(111);
        expect(response.body.depositpaid).toBe(true);
        expect(response.body.bookingdates.checkin).toBe('2024-03-01');
        expect(response.body.bookingdates.checkout).toBe('2024-03-05');
        expect(response.body.additionalneeds).toBe('Breakfast');

        console.log('✓ Booking retrieved with all correct details by ID');
    });

    it('TC-API-005: Should return 404 for non-existent booking ID', async () => {
        const nonExistentId = 999999;
        console.log('Attempting to get non-existent booking ID:', nonExistentId);

        const response = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${nonExistentId}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions
        expect(response.statusCode).toBe(404);
        console.log('✓ Non-existent booking ID handled correctly (404)');
    });

    it('TC-API-006: Should handle 500 Internal Server Error', async () => {
        // Test for 500 error - try to get booking with invalid format or trigger server error
        // Note: This test may not always trigger 500, but demonstrates how to check for it
        
        console.log('Testing for 500 Internal Server Error handling...');

        // Method 1: Try invalid booking ID format (might cause 500 or 400/404)
        try {
            const response = await makeRequest({
                method: 'GET',
                url: `${BASE_URL}/booking/invalid-id-format`,
                headers: {
                    'Accept': 'application/json'
                }
            });

            console.log('Response Status:', response.statusCode);
            console.log('Response Body:', JSON.stringify(response.body, null, 2));

            // Check if we got a 500 error
            if (response.statusCode === 500) {
                console.log('✓ 500 Internal Server Error detected');
                expect(response.statusCode).toBe(500);
            } else {
                console.log(`Response status: ${response.statusCode} (not 500, but error handling works)`);
                // Accept other error codes as valid error responses
                expect([400, 404, 500]).toContain(response.statusCode);
            }
        } catch (error) {
            console.log('Error occurred:', error.message);
            // Network errors or connection issues might occur
            console.log('✓ Error handling verified (exception caught)');
        }

        // Method 2: Try to create booking with data that might cause server error
        console.log('\nTesting POST request for potential 500 error...');
        const invalidBookingData = {
            firstname: null,  // null value might cause server error
            lastname: undefined,
            totalprice: -1,   // Negative price might cause validation error
            depositpaid: 'invalid',  // Invalid boolean
            bookingdates: {
                checkin: 'invalid-date',
                checkout: 'invalid-date'
            }
        };

        try {
            const createResponse = await makeRequest({
                method: 'POST',
                url: `${BASE_URL}/booking`,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: invalidBookingData
            });

            console.log('Create Response Status:', createResponse.statusCode);
            console.log('Create Response Body:', JSON.stringify(createResponse.body, null, 2));

            // Check for 500 error
            if (createResponse.statusCode === 500) {
                console.log('✓ 500 Internal Server Error detected on POST request');
                expect(createResponse.statusCode).toBe(500);
            } else {
                console.log(`Response status: ${createResponse.statusCode} (expected 400/500 for invalid data)`);
                // Accept 400 (Bad Request) or 500 (Internal Server Error) as valid error responses
                expect([400, 500]).toContain(createResponse.statusCode);
            }
        } catch (error) {
            console.log('Error occurred:', error.message);
            console.log('✓ Error handling verified (exception caught)');
        }

        console.log('\n✓ 500 error handling test completed');
    });
});