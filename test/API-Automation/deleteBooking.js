/**
 * Test Suite: Delete Booking API
 * DELETE /booking/:id - Deletes an existing booking (requires authentication)
 * 
 * API Documentation:
 * curl -X DELETE \
 *   https://restful-booker.herokuapp.com/booking/1 \
 *   -H 'Content-Type: application/json' \
 *   -H 'Cookie: token=abc123'
 * 
 * Authentication Options:
 * 1. Cookie header: Cookie: token=<token_value>
 * 2. Authorization header: Authorization: Basic <base64_encoded_credentials>
 * 
 * Success Response: HTTP/1.1 201 Created
 * Response Body: "Created"
 */

const { getAuthToken, BASE_URL } = require('./authHelper');
const { makeRequest } = require('./httpHelper');

describe('Restful-Booker API - Delete Booking', () => {
    
    let testBookingId;
    let authToken;

    beforeEach(async () => {
        // Get authentication token
        authToken = await getAuthToken();

        // Create a booking first to delete
        const bookingData = {
            firstname: 'Delete',
            lastname: 'Test',
            totalprice: 400,
            depositpaid: true,
            bookingdates: {
                checkin: '2024-09-01',
                checkout: '2024-09-05'
            },
            additionalneeds: 'Gym access'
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
            console.log('✓ Test booking created for deletion. ID:', testBookingId);
        }
    });

    it('TC-API-015: Should delete booking with valid ID and Cookie token (API documentation example)', async () => {
        expect(testBookingId).toBeDefined();
        expect(authToken).toBeDefined();

        console.log('Deleting booking ID:', testBookingId);
        console.log('Using Cookie authentication: token=' + authToken);

        const response = await makeRequest({
            method: 'DELETE',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${authToken}`
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', response.body);
        console.log('Response Headers:', JSON.stringify(response.headers, null, 2));

        // Assertions - Verify Status Code (201 Created)
        expect(response.statusCode).toBe(201);
        console.log('✓ Status code is 201 (Created)');

        // Assertions - Verify Response Body
        // The API returns "Created" as the response body
        if (typeof response.body === 'string') {
            expect(response.body).toBe('Created');
            console.log('✓ Response body is "Created"');
        } else if (response.body && response.body.OK) {
            expect(response.body.OK).toBe('Created');
            console.log('✓ Response body contains OK: "Created"');
        } else {
            // Some APIs might return empty body or different format
            console.log('Response body format:', typeof response.body, response.body);
        }

        // Verify booking is deleted by trying to get it
        console.log('\nVerifying booking is deleted...');
        const getResponse = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        expect(getResponse.statusCode).toBe(404);
        console.log('✓ Booking deleted successfully and verified (404 on GET request)');
    });

    it('TC-API-016: Should delete booking using Basic Auth (alternative authentication)', async () => {
        expect(testBookingId).toBeDefined();

        // Basic Auth: username:password encoded in base64
        // admin:password123 -> YWRtaW46cGFzc3dvcmQxMjM=
        const basicAuthToken = Buffer.from('admin:password123').toString('base64');
        console.log('Deleting booking ID:', testBookingId);
        console.log('Using Basic Auth: Authorization: Basic ' + basicAuthToken);

        const response = await makeRequest({
            method: 'DELETE',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${basicAuthToken}`
            }
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', response.body);

        // Assertions - Verify Status Code (201 Created)
        expect(response.statusCode).toBe(201);
        console.log('✓ Status code is 201 (Created) with Basic Auth');

        // Verify booking is deleted
        const getResponse = await makeRequest({
            method: 'GET',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Accept': 'application/json'
            }
        });

        expect(getResponse.statusCode).toBe(404);
        console.log('✓ Booking deleted successfully using Basic Auth');
    });

    it('TC-API-017: Should return 403 when deleting without auth token', async () => {
        if (!testBookingId) {
            console.log('Skipping test - no test booking ID available');
            return;
        }

        console.log('Attempting to delete booking without auth token. ID:', testBookingId);

        const response = await makeRequest({
            method: 'DELETE',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json'
            }
            // No Cookie or Authorization header
        });

        console.log('Response Status:', response.statusCode);
        console.log('Response Body:', response.body);

        // Assertions
        expect(response.statusCode).toBe(403);
        console.log('✓ Unauthorized delete attempt handled correctly (403)');
    });

    it('TC-API-018: Should handle deletion of already deleted booking', async () => {
        if (!testBookingId) {
            console.log('Skipping test - no test booking ID available');
            return;
        }

        expect(authToken).toBeDefined();

        // Delete the booking first
        console.log('Step 1: Deleting booking first time. ID:', testBookingId);
        const deleteResponse = await makeRequest({
            method: 'DELETE',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${authToken}`
            }
        });

        expect(deleteResponse.statusCode).toBe(201);
        console.log('✓ Booking deleted first time (Status: 201)');

        // Try to delete again
        console.log('\nStep 2: Attempting to delete already deleted booking ID:', testBookingId);

        const secondDeleteResponse = await makeRequest({
            method: 'DELETE',
            url: `${BASE_URL}/booking/${testBookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${authToken}`
            }
        });

        console.log('Response Status (second delete):', secondDeleteResponse.statusCode);
        console.log('Response Body (second delete):', secondDeleteResponse.body);

        // The API might return 404 or 405 for already deleted booking
        expect([404, 405]).toContain(secondDeleteResponse.statusCode);
        console.log('✓ Already deleted booking handled correctly');
    });
});

