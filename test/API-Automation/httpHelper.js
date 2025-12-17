/**
 * HTTP Helper for API Testing
 * Uses Node's built-in https module to make HTTP requests
 */

const https = require('https');
const http = require('http');
const { URL } = require('url');

/**
 * Make HTTP request
 * @param {Object} options - Request options
 * @returns {Promise<Object>} Response object with statusCode and body
 */
function makeRequest(options) {
    return new Promise((resolve, reject) => {
        const url = new URL(options.url);
        const isHttps = url.protocol === 'https:';
        const client = isHttps ? https : http;

        const requestOptions = {
            hostname: url.hostname,
            port: url.port || (isHttps ? 443 : 80),
            path: url.pathname + url.search,
            method: options.method || 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...options.headers
            }
        };

        const req = client.request(requestOptions, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                let body;
                try {
                    body = data ? JSON.parse(data) : {};
                } catch (e) {
                    body = data;
                }

                resolve({
                    statusCode: res.statusCode,
                    statusMessage: res.statusMessage,
                    headers: res.headers,
                    body: body
                });
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        // Send request body if provided
        if (options.body) {
            if (typeof options.body === 'object') {
                req.write(JSON.stringify(options.body));
            } else {
                req.write(options.body);
            }
        }

        req.end();
    });
}

module.exports = {
    makeRequest
};

