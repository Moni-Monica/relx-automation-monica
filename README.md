# Automation Test Suite

This project contains comprehensive automation tests for both **Web UI** and **API** testing using WebDriverIO and Node.js.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Cases Documentation](#test-cases-documentation)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

This automation test suite includes:

### Web Automation Tests
- **Website**: https://www.cheapflights.com.au
- **Test Cases**: 10 test cases covering Logo/Login validation, Flight Search, and Search Results
- **Framework**: WebDriverIO with Mocha

### API Automation Tests
- **API**: https://restful-booker.herokuapp.com
- **Test Cases**: 18 test cases covering Create, Update, Get, and Delete Booking operations
- **Framework**: Node.js with custom HTTP helper

---

## 📁 Project Structure

```
Automationtest/
├── test/
│   ├── Web-Automation/
│   │   ├── logo-login.test.js          # Logo and Login Button Validation (3 test cases)
│   │   ├── search-results.test.js      # Flight Search Functionality (3 test cases)
│   │   └── flight-search.test.js       # Flight Search Results (4 test cases)
│   └── API-Automation/
│       ├── authHelper.js               # Authentication helper functions
│       ├── httpHelper.js               # HTTP request helper
│       ├── createBooking.js           # Create Booking API tests (4 test cases)
│       ├── getBooking.js              # Get Booking API tests (6 test cases)
│       ├── updateBooking.js           # Update Booking API tests (4 test cases)
│       └── deleteBooking.js           # Delete Booking API tests (4 test cases)
├── package.json                        # Project dependencies and scripts
├── wdio.conf.js                       # WebDriverIO configuration
├── Test_Cases_Automation.xlsx         # Combined test cases Excel file (API + Web)
├── convert-md-to-excel.js             # Script to convert Markdown to Excel
├── improve-excel-test-cases.js       # Script to improve test steps in Excel
├── combine-excel-sheets.js            # Script to combine API and Web test cases
└── README.md                          # This file
```

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`
   - Verify npm: `npm --version`

2. **Chrome Browser** (latest version)
   - Required for Web automation tests
   - ChromeDriver will be installed automatically

3. **Git** (optional, for cloning the repository)

---

## 🚀 Installation

### Step 1: Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd Automationtest

# Or download and extract the project folder
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- WebDriverIO and related packages
- ChromeDriver service
- xlsx library (for Excel file generation)

### Step 3: Verify Installation

```bash
# Check if WebDriverIO is installed
npx wdio --version

# Check if ChromeDriver is available
npx chromedriver --version
```

---

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

This will run all Web automation tests.

### Run Specific Test Suites

#### Web Automation Tests

```bash
# Run Logo and Login tests
npm run test:logo

# Run Flight Search tests
npm run test:search

# Run Search Results tests
npm run test:results
```

#### API Automation Tests

API tests are run automatically when you run `npm test`. They are located in:
- `test/API-Automation/createBooking.js`
- `test/API-Automation/getBooking.js`
- `test/API-Automation/updateBooking.js`
- `test/API-Automation/deleteBooking.js`

### Run Tests in Non-Headless Mode

By default, tests run in headless mode. To see the browser:

1. Open `wdio.conf.js`
2. Find the Chrome options section
3. Remove or comment out the `--headless` flag

```javascript
capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
        args: [
            // '--headless',  // Comment this line to see the browser
            '--disable-gpu',
            '--no-sandbox'
        ]
    }
}]
```

---

## 📊 Test Cases Documentation

### Excel Test Cases File

The project includes a comprehensive Excel file with all test cases:

**File**: `Test_Cases_Automation.xlsx`

This file contains **2 sheets**:
1. **API Test Cases** - 18 test cases
2. **Web Test Cases** - 10 test cases

**Total**: 28 test cases

### Excel File Columns

Each test case includes:
- **Test Case ID**: Unique identifier (e.g., TC-API-001, TC-001)
- **Test Case Name**: Descriptive name of the test
- **Category/Module**: Test category (e.g., "Create Booking API Test Cases")
- **Endpoint/URL**: API endpoint or web URL
- **Objective**: What the test verifies
- **Preconditions**: Required setup
- **Test Steps**: Detailed step-by-step instructions
- **Expected Results**: What should happen
- **Assertions**: Specific validation checks

### Generate/Update Excel Files

#### Convert Markdown to Excel

If you have Markdown test case files, convert them to Excel:

```bash
npm run convert:excel
```

This creates separate Excel files:
- `Test_Cases_API_Automation.xlsx`
- `Test_Cases_Web_Automation.xlsx`

#### Improve Test Steps in Excel

To improve test steps for better clarity:

```bash
npm run improve:excel
```

This updates the test steps to be more detailed and easier to understand.

#### Combine API and Web Test Cases

To combine both API and Web test cases into a single Excel file with multiple sheets:

```bash
npm run combine:excel
```

This creates/updates `Test_Cases_Automation.xlsx` with both sheets.

---

## ⚙️ Configuration

### WebDriverIO Configuration

The main configuration file is `wdio.conf.js`. Key settings:

- **Browser**: Chrome
- **Base URL**: https://www.cheapflights.com.au
- **Framework**: Mocha
- **Timeout**: 60 seconds
- **Headless Mode**: Enabled by default

### API Configuration

API tests use:
- **Base URL**: https://restful-booker.herokuapp.com
- **Authentication**: Token-based (Cookie) or Basic Auth
- **HTTP Client**: Custom helper using Node.js `https` module

### Test Data

- Test bookings are created dynamically during test execution
- Authentication tokens are obtained automatically
- No external test data files required

---

## 📝 Test Cases Summary

### Web Automation (10 Test Cases)

#### Use Case A: Logo and Login Button Validation
- **TC-001**: Should display the CheapFlights logo
- **TC-002**: Should display the Sign in button
- **TC-003**: Should display the Logo and Sign in button

#### Use Case B: Flight Search Functionality
- **TC-004**: Should enter From and To values and verify populated
- **TC-005**: Should select departure and return dates and verify format
- **TC-006**: Should select travelers, click search and verify results page

#### Use Case C: Flight Search Results
- **TC-001**: Should verify flight search results URL and page title
- **TC-002**: Should verify flight results are displayed
- **TC-003**: Should verify price sorting buttons are clickable
- **TC-004**: Should click sorting buttons and verify results are filtered

### API Automation (18 Test Cases)

#### Create Booking API (4 test cases)
- **TC-API-001**: Should create a new booking successfully
- **TC-API-002**: Should create booking with minimum required fields
- **TC-API-003**: Should create booking using API documentation example
- **TC-API-004**: Should return error for invalid booking data

#### Update Booking API (4 test cases)
- **TC-API-005**: Should update booking with full data
- **TC-API-006**: Should return 403 when updating without auth token
- **TC-API-007**: Should return 404/405 for invalid booking ID
- **TC-API-008**: Should update booking with partial data

#### Get Booking API (6 test cases)
- **TC-API-009**: Should get all booking IDs
- **TC-API-010**: Should get booking by ID from all booking IDs list
- **TC-API-011**: Should get booking by ID from the list (dynamic)
- **TC-API-012**: Should get booking by ID and verify all response fields
- **TC-API-013**: Should return 404 for non-existent booking ID
- **TC-API-014**: Should handle 500 Internal Server Error

#### Delete Booking API (4 test cases)
- **TC-API-015**: Should delete booking with valid ID and Cookie token
- **TC-API-016**: Should delete booking using Basic Auth
- **TC-API-017**: Should return 403 when deleting without auth token
- **TC-API-018**: Should handle deletion of already deleted booking

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. ChromeDriver Version Mismatch

**Error**: `This version of ChromeDriver only supports Chrome version X`

**Solution**:
```bash
# Update ChromeDriver in package.json to match your Chrome version
npm install chromedriver@<version> --save-dev

# Or update Chrome browser to the latest version
```

#### 2. Element Not Found Errors

**Error**: `element still not displayed after 10000ms`

**Solutions**:
- Increase timeout in test files
- Check if website structure has changed
- Update selectors if needed
- Verify network connectivity

#### 3. API Request Failures

**Error**: `TypeError: Cannot read property 'statusCode' of undefined`

**Solutions**:
- Check internet connectivity
- Verify API endpoint is accessible
- Check authentication token is valid
- Review request headers and body format

#### 4. Excel File Generation Issues

**Error**: `Cannot find module 'xlsx'`

**Solution**:
```bash
npm install xlsx --save
```

#### 5. Tests Running Too Slowly

**Solutions**:
- Run tests in headless mode (default)
- Reduce wait timeouts (if stable)
- Run specific test suites instead of all tests
- Check system resources (CPU, RAM)

#### 6. Bot Detection on Website

**Issue**: Website redirects to bot detection page

**Solution**:
- Some tests verify clickability instead of actual clicking
- Tests use human-like delays and JavaScript clicks
- Direct URL navigation is used where possible

---

## 📚 Additional Resources

### WebDriverIO Documentation
- Official Docs: https://webdriver.io/docs/gettingstarted
- API Reference: https://webdriver.io/docs/api

### Restful-Booker API Documentation
- API Docs: https://restful-booker.herokuapp.com/apidoc/index.html

### Project Scripts

All available npm scripts:

```bash
# Run all tests
npm test

# Run specific test suites
npm run test:logo
npm run test:search
npm run test:results

# Excel file operations
npm run convert:excel      # Convert Markdown to Excel
npm run improve:excel       # Improve test steps in Excel
npm run combine:excel       # Combine API and Web test cases
```

**Happy Testing! 🚀**
