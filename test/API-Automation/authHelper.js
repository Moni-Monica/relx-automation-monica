const { makeRequest } = require('./httpHelper');

const BASE_URL = 'https://restful-booker.herokuapp.com';

/**
 * Get authentication token
 * @returns {Promise<string>}
 */
async function getAuthToken() {
    const response = await makeRequest({
        method: 'POST',
        url: `${BASE_URL}/auth`,
        headers: {
            'Content-Type': 'application/json'
        },
        body: {
            username: 'admin',
            password: 'password123'
        }
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('token');

    return response.body.token;
}

module.exports = {
    getAuthToken,
    BASE_URL
};
