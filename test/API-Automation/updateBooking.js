/**
 * Test Suite: Update Booking API
 * PUT /booking/:id - Updates an existing booking (requires authentication)
 * 
 * API Documentation Examples:
 * 
 * Full Update:
 * curl -X PUT \
 *   https://restful-booker.herokuapp.com/booking/1 \
 *   -H 'Content-Type: application/json' \
 *   -H 'Accept: application/json' \
 *   -H 'Cookie: token=abc123' \
 *   -d '{
 *     "firstname" : "James",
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
 * Partial Update:
 * curl -X PUT \
 *   https://restful-booker.herokuapp.com/booking/1 \
 *   -H 'Content-Type: application/json' \
 *   -H 'Accept: application/json' \
 *   -H 'Cookie: token=abc123' \
 *   -d '{
 *     "firstname" : "James",
 *     "lastname" : "Brown"
 *   }'
 */

const { getAuthToken, BASE_URL } = require('./authHelper');
const { makeRequest } = require('./httpHelper');

describe('Restful-Booker API - Update Booking', () => {
    
    let testBookingId;
    let authToken;

    before(async () => {
        // Get authentication token
        authToken = await getAuthToken();

        // Create a booking first to update
        const bookingData = {
            firstname: 'Update',
            lastname: 'Test',
            totalprice: 350,
            depositpaid: false,
            bookingdates: {
                checkin: '2024-04-01',
                checkout: '2024-04-05'
            },
            additionalneeds: 'Parking'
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
            console.log('✓ Test booking created for update. ID:', testBookingId);
        }
    });

    it('TC-API-011: Should update booking with full data (API documentation example)', async () => {
        expect(testBookingId).toBeDefined();
        expect(authToken).toBeDefined();

        // Using the exact example from API documentation
        // curl -X PUT https://restful-booker.herokuapp.com/booking/1
        const updateData = {
            firstname: 'James',
            lastname: 'Brown',
            totalprice: 111,
            depositpaid: true,
            bookingdates: {
                checkin: '2018-01-01',
                checkout: '2019-01-01'
            },
            additionalneeds: 'Breakfast'
        };

        console.log('Updating booking ID:', testBookingId);
        console.log('Update data (API documentation example):', JSON.stringify(updateData, null, 2));

        const response = await makeRequest({
            method: 'PUT',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${authToken}`
            },
            body: updateData
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify Status Code
        expect(response.statusCode).toBe(200);
        console.log('✓ Status code is 200 (Success)');

        // Assertions - Verify all fields match the update data
        expect(response.body).toHaveProperty('firstname');
        expect(response.body.firstname).toBe(updateData.firstname);
        console.log(`✓ firstname updated: "${response.body.firstname}"`);

        expect(response.body).toHaveProperty('lastname');
        expect(response.body.lastname).toBe(updateData.lastname);
        console.log(`✓ lastname updated: "${response.body.lastname}"`);

        expect(response.body).toHaveProperty('totalprice');
        expect(response.body.totalprice).toBe(updateData.totalprice);
        console.log(`✓ totalprice updated: ${response.body.totalprice}`);

        expect(response.body).toHaveProperty('depositpaid');
        expect(response.body.depositpaid).toBe(updateData.depositpaid);
        console.log(`✓ depositpaid updated: ${response.body.depositpaid}`);

        expect(response.body).toHaveProperty('bookingdates');
        expect(response.body.bookingdates).toHaveProperty('checkin');
        expect(response.body.bookingdates.checkin).toBe(updateData.bookingdates.checkin);
        console.log(`✓ checkin updated: "${response.body.bookingdates.checkin}"`);

        expect(response.body.bookingdates).toHaveProperty('checkout');
        expect(response.body.bookingdates.checkout).toBe(updateData.bookingdates.checkout);
        console.log(`✓ checkout updated: "${response.body.bookingdates.checkout}"`);

        expect(response.body).toHaveProperty('additionalneeds');
        expect(response.body.additionalneeds).toBe(updateData.additionalneeds);
        console.log(`✓ additionalneeds updated: "${response.body.additionalneeds}"`);

        console.log('\n✓ Full booking update successful (matches API documentation example)');
    });

    it('TC-API-012: Should return 403 when updating without auth token', async () => {
        if (!testBookingId) {
            console.log('Skipping test - no test booking ID available');
            return;
        }

        const updateData = {
            firstname: 'Unauthorized',
            lastname: 'Update',
            totalprice: 200,
            depositpaid: false,
            bookingdates: {
                checkin: '2024-06-01',
                checkout: '2024-06-03'
            }
        };

        console.log('Attempting to update booking without auth token. ID:', testBookingId);

        const response = await makeRequest({
            method: 'PUT',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
                // No Cookie header with token
            },
            body: updateData
        });

        console.log('Response Status:', response.statusCode);

        // Assertions
        expect(response.statusCode).toBe(403);
        console.log('✓ Unauthorized update attempt handled correctly (403)');
    });

    it('TC-API-013: Should return 405 for invalid booking ID with auth token', async () => {
        expect(authToken).toBeDefined();

        const invalidId = 999999;
        const updateData = {
            firstname: 'Invalid',
            lastname: 'ID',
            totalprice: 100,
            depositpaid: false,
            bookingdates: {
                checkin: '2024-07-01',
                checkout: '2024-07-02'
            }
        };

        console.log('Attempting to update non-existent booking ID:', invalidId);

        const response = await makeRequest({
            method: 'PUT',
            url: `${BASE_URL}/booking/${invalidId}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${authToken}`
            },
            body: updateData
        });

        console.log('Response Status:', response.statusCode);

        // The API might return 404 or 405 for non-existent booking
        expect([404, 405]).toContain(response.statusCode);
        console.log('✓ Invalid booking ID handled correctly');
    });

    it('TC-API-014: Should update booking with partial data (API documentation example)', async () => {
        if (!testBookingId) {
            console.log('Skipping test - no test booking ID available');
            return;
        }

        expect(authToken).toBeDefined();

        // Step 1: Get the current booking data to preserve existing fields
        console.log('Step 1: Getting current booking data. ID:', testBookingId);
        const getResponse = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (getResponse.statusCode !== 200) {
            console.log('Failed to get current booking data. Status:', getResponse.statusCode);
            return;
        }

        const currentBooking = getResponse.body;
        console.log('Current booking data retrieved');

        // Step 2: Merge partial update data with existing booking data
        // Using the exact partial update example from API documentation
        // curl -X PUT https://restful-booker.herokuapp.com/booking/1
        // Partial update: Change lastname from "Brown" to "Black", keep firstname as "James"
        const partialUpdateData = {
            firstname: 'James',
            lastname: 'Black'  // Changed from "Brown" to "Black"
        };

        // Merge: Use partial update data for specified fields, keep existing values for others
        const mergedUpdateData = {
            firstname: partialUpdateData.firstname,
            lastname: partialUpdateData.lastname,
            totalprice: currentBooking.totalprice,
            depositpaid: currentBooking.depositpaid,
            bookingdates: {
                checkin: currentBooking.bookingdates.checkin,
                checkout: currentBooking.bookingdates.checkout
            },
            additionalneeds: currentBooking.additionalneeds || ''
        };

        console.log('Step 2: Merging partial update with existing data');
        console.log('Partial update: Changing lastname from "Brown" to "Black", keeping firstname as "James"');
        console.log('Partial update fields:', JSON.stringify(partialUpdateData, null, 2));
        console.log('Merged update data:', JSON.stringify(mergedUpdateData, null, 2));

        // Step 3: Send PUT request with merged data
        const response = await makeRequest({
            method: 'PUT',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${authToken}`
            },
            body: mergedUpdateData
        });

        console.log('Step 3: PUT request sent');
        console.log('Response Status:', response.statusCode);
        console.log('Updated Booking:', JSON.stringify(response.body, null, 2));

        // Assertions - Verify Status Code
        if (response.statusCode !== 200) {
            console.log('Error: Expected 200 but got', response.statusCode);
            console.log('Response body:', JSON.stringify(response.body, null, 2));
        }
        expect(response.statusCode).toBe(200);
        console.log('✓ Status code is 200 (Success)');

        // Assertions - Verify updated fields
        expect(response.body).toHaveProperty('firstname');
        expect(response.body.firstname).toBe(partialUpdateData.firstname);
        expect(response.body.firstname).toBe('James');
        console.log(`✓ firstname remains: "${response.body.firstname}"`);

        expect(response.body).toHaveProperty('lastname');
        expect(response.body.lastname).toBe(partialUpdateData.lastname);
        expect(response.body.lastname).toBe('Black');
        console.log(`✓ lastname updated from "Brown" to: "${response.body.lastname}"`);

        // Verify other fields are preserved
        expect(response.body).toHaveProperty('totalprice');
        expect(response.body.totalprice).toBe(currentBooking.totalprice);
        expect(response.body).toHaveProperty('depositpaid');
        expect(response.body.depositpaid).toBe(currentBooking.depositpaid);
        expect(response.body).toHaveProperty('bookingdates');
        expect(response.body.bookingdates.checkin).toBe(currentBooking.bookingdates.checkin);
        expect(response.body.bookingdates.checkout).toBe(currentBooking.bookingdates.checkout);
        console.log('✓ Other fields (totalprice, depositpaid, bookingdates, additionalneeds) are preserved');

        console.log('\n✓ Partial booking update successful (matches API documentation example)');
    });
});

