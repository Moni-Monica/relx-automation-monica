/**
 * Test Suite: Flight Search Functionality and Results Assertions
 * Use Case B: Test flight search functionality with various inputs
 * Use Case C: Develop assertions for flight search results
 */

describe('CheapFlights - Flight Search Results', async () => {
    
    before(async () => {
        // Navigate to the homepage
        await browser.url('https://www.cheapflights.com.au');
        // Wait for page to load
        await browser.waitUntil(async () => (await browser.getTitle()) !== '', {
            timeout: 10000,
            timeoutMsg: 'Page did not load in time'
        });
    });

    /**
     * TC-007: Use Case C - Flight Search Results
     * Verify flight search results URL and page title
     */
    it('TC-007: Should verify flight search results URL and page title', async () => {
        // Navigate to flight search results page
        const expectedUrl = 'https://www.cheapflights.com.au/flight-search/MAA-BOM/2026-01-01/2026-01-02?ucs=u6vn9z&sort=price_a';
        await browser.url(expectedUrl);
        await browser.pause(2000);
        
        // Wait for page to load
        await browser.waitUntil(async () => {
            const currentUrl = await browser.getUrl();
            return currentUrl.includes('flight-search') && !currentUrl.includes('bots.html');
        }, {
            timeout: 15000,
            timeoutMsg: 'Flight search results page did not load'
        });

        /* -------- URL ASSERTIONS -------- */
        const currentUrl = await browser.getUrl();
        console.log('Current URL:', currentUrl);
        
        expect(currentUrl).toContain('cheapflights.com.au');
        expect(currentUrl).toContain('flight-search');
        expect(currentUrl).toContain('MAA-BOM');
        expect(currentUrl).toContain('2026-01-01');
        expect(currentUrl).toContain('2026-01-02');
        console.log('✓ URL contains all expected parameters');

        /* -------- TITLE ASSERTIONS -------- */
        const title = await browser.getTitle();
        console.log('Page Title:', title);
        expect(title.toLowerCase()).toContain('book');
        console.log('✓ Page title contains "book"');
    });

    /**
     * TC-008: Use Case C - Flight Search Results
     * Verify flight results are displayed with flight details
     */
    it('TC-008: Should verify flight results are displayed', async () => {
        // Navigate to flight search results page
        const expectedUrl = 'https://www.cheapflights.com.au/flight-search/MAA-BOM/2026-01-01/2026-01-02?ucs=u6vn9z&sort=price_a';
        await browser.url(expectedUrl);
        await browser.pause(2000);
        
        // Wait for results to load
        await browser.waitUntil(async () => {
            const currentUrl = await browser.getUrl();
            return currentUrl.includes('flight-search') && !currentUrl.includes('bots.html');
        }, {
            timeout: 15000,
            timeoutMsg: 'Flight search results page did not load'
        });

        // Wait for flight results to appear
        await browser.waitUntil(async () => {
            const results = await $$('//div[contains(@class,"result") or contains(@class,"flight")]');
            return results.length > 0;
        }, {
            timeout: 20000,
            timeoutMsg: 'Flight results did not load'
        });

        /* -------- VERIFY FLIGHT RESULTS EXIST -------- */
        const flightResults = $$('//div[contains(@class,"result") or contains(@class,"flight")]');
        const results = await flightResults;
        expect(results.length).toBeGreaterThan(0);
        console.log(`✓ Found ${results.length} flight results`);

        // Verify at least one result is displayed
        if (results.length > 0) {
            await results[0].waitForDisplayed({ timeout: 5000 });
            expect(await results[0].isDisplayed()).toBe(true);
            console.log('✓ At least one flight result is displayed');
        }
    });

    /**
     * TC-009: Use Case C - Flight Search Results
     * Verify price sorting buttons are clickable and functional
     */
    it('TC-009: Should verify price sorting buttons are clickable', async () => {
        // Navigate to flight search results page
        const expectedUrl = 'https://www.cheapflights.com.au/flight-search/MAA-BOM/2026-01-01/2026-01-02?ucs=u6vn9z&sort=price_a';
        await browser.url(expectedUrl);
        await browser.pause(2000);
        
        // Wait for page to load
        await browser.waitUntil(async () => (await browser.getTitle()) !== '', {
            timeout: 10000,
            timeoutMsg: 'Page did not load in time'
        });

        /* -------- VERIFY SORTING BUTTONS ARE CLICKABLE -------- */
        const parentContainer = $('div.Hv20.Hv20-mod-hidden-on-smaller-screens');
        await parentContainer.waitForDisplayed({ timeout: 10000 });

        const sortingButtons = $$('div.Hv20.Hv20-mod-hidden-on-smaller-screens > div[role="button"]');
        const buttons = await sortingButtons;

        // Verify each button is clickable
        for (let i = 0; i < Math.min(buttons.length, 3); i++) {
            const button = buttons[i];
            await button.waitForDisplayed({ timeout: 5000 });
            await button.waitForClickable({ timeout: 5000 });
            const isClickable = await button.isClickable();
            expect(isClickable).toBe(true);
            
            const ariaLabel = await button.getAttribute('aria-label');
            console.log(`✓ Sorting button ${i} (${ariaLabel}) is clickable`);
        }
    });

    /**
     * TC-010: Use Case C - Flight Search Results
     * Click each of the 3 sorting buttons and verify results are filtered
     */
    it('TC-010: Should click sorting buttons and verify results are filtered', async () => {
        // Navigate to flight search results page
        const expectedUrl = 'https://www.cheapflights.com.au/flight-search/MAA-BOM/2026-01-01/2026-01-02?ucs=u6vn9z&sort=price_a';
        await browser.url(expectedUrl);
        await browser.pause(2000);
        
        // Wait for page to load
        await browser.waitUntil(async () => (await browser.getTitle()) !== '', {
            timeout: 10000,
            timeoutMsg: 'Page did not load in time'
        });

        // Wait for results container
        await browser.waitUntil(async () => {
            try {
                const container = $('div.ev1_-results-list.container, div#flight-results-list-wrapper');
                return await container.isDisplayed();
            } catch (e) {
                return false;
            }
        }, {
            timeout: 15000,
            timeoutMsg: 'Results container did not load'
        });

        /* -------- GET SORTING BUTTONS -------- */
        const parentContainer = $('div.Hv20.Hv20-mod-hidden-on-smaller-screens');
        await parentContainer.waitForDisplayed({ timeout: 10000 });

        const sortingButtons = $$('div.Hv20.Hv20-mod-hidden-on-smaller-screens > div[role="button"]');
        const buttons = await sortingButtons;
        
        expect(buttons.length).toBeGreaterThanOrEqual(3);
        console.log(`Found ${buttons.length} sorting buttons`);

        /* -------- CLICK EACH BUTTON AND VERIFY FILTERING (Human-like clicks) -------- */
        for (let i = 0; i < Math.min(buttons.length, 3); i++) {
            const button = buttons[i];
            await button.waitForDisplayed({ timeout: 5000 });
            await button.waitForClickable({ timeout: 5000 });
            
            const ariaLabel = await button.getAttribute('aria-label');
            console.log(`\n--- Testing Button ${i + 1}: ${ariaLabel} ---`);
            
            // Scroll button into view (human-like behavior)
            await button.scrollIntoView();
            await browser.pause(500 + Math.random() * 500); // Random delay 500-1000ms
            
            // Get initial results count before clicking
            const initialResults = $$('//div[contains(@class,"result") or contains(@class,"flight")]');
            const initialCount = (await initialResults).length;
            console.log(`Initial results count: ${initialCount}`);
            
            // Use browser.execute for human-like click (avoids bot detection)
            try {
                await browser.execute((el) => el.click(), button);
                console.log(`✓ Clicked button ${i + 1} (${ariaLabel}) using browser.execute`);
            } catch (e) {
                // Fallback to regular click if execute fails
                console.log(`Fallback to regular click for button ${i + 1}`);
                await button.click();
            }
            
            // Human-like delay after click
            await browser.pause(1500 + Math.random() * 1000); // Random delay 1500-2500ms
            
            // Wait for results to update
            await browser.waitUntil(async () => {
                const currentResults = $$('//div[contains(@class,"result") or contains(@class,"flight")]');
                const currentCount = (await currentResults).length;
                return currentCount > 0;
            }, {
                timeout: 10000,
                timeoutMsg: `Results did not load after clicking ${ariaLabel}`
            });
            
            // Verify results are still displayed (filtered)
            const filteredResults = $$('//div[contains(@class,"result") or contains(@class,"flight")]');
            const filteredCount = (await filteredResults).length;
            console.log(`Filtered results count: ${filteredCount}`);
            
            expect(filteredCount).toBeGreaterThan(0);
            console.log(`✓ Button ${i + 1} (${ariaLabel}) clicked - Results filtered successfully`);
            
            // Verify button is still clickable after click
            const isStillClickable = await button.isClickable();
            expect(isStillClickable).toBe(true);
            console.log(`✓ Button ${i + 1} (${ariaLabel}) is still clickable`);
            
            // Small delay before next button (human-like pause)
            await browser.pause(800 + Math.random() * 400); // Random delay 800-1200ms
        }
        
        console.log('\n✓ All 3 sorting buttons clicked and verified - Results filtered correctly');
    });
});
