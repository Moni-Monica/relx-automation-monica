describe('CheapFlights Homepage - UI Validation', () => {

    before(async () => {
        await browser.url('https://www.cheapflights.com.au');
        await browser.waitUntil(
            async () => (await browser.getTitle()) !== '',
            {
                timeout: 10000,
                timeoutMsg: 'Page did not load properly'
            }
        );
    });

    it('TC-001: Should display the CheapFlights logo', async () => {
        const logo = $('//a[contains(@class,"gPDR-main-logo-link")]');

        await logo.waitForDisplayed({ timeout: 5000 });

        console.log('Logo displayed:', await logo.isDisplayed());
        await expect(logo).toBeDisplayed();
        await expect(logo).toBeExisting();
    });

    it('TC-002: Should display the Sign in button', async () => {
        const signInButton = $('//div[@role="button" and contains(.,"Sign in")]');

        await signInButton.waitForDisplayed({ timeout: 5000 });

        console.log('Sign in displayed:', await signInButton.isDisplayed());
        await expect(signInButton).toBeDisplayed();

        console.log('Sign in exists:', await signInButton.isExisting());
        await expect(signInButton).toBeExisting();

        console.log('Sign in clickable:', await signInButton.isClickable());
        await expect(signInButton).toBeClickable();

        console.log('Sign in text:', await signInButton.getText());
        await expect(signInButton).toHaveText(expect.stringContaining('Sign in'));
    });

    it('TC-003: Should display the Logo and Sign in button', async () => {

        const logo = $('a.gPDR-main-logo-link');
        const signInButton = $('//div[@role="button" and contains(.,"Sign in")]');

        await logo.waitForDisplayed({ timeout: 5000 });
        await signInButton.waitForDisplayed({ timeout: 5000 });

        console.log('Logo exists:', await logo.isExisting());
        console.log('Sign in exists:', await signInButton.isExisting());

        await expect(logo).toBeExisting();
        await expect(signInButton).toBeExisting();

        console.log('Logo displayed:', await logo.isDisplayed());
        console.log('Sign in displayed:', await signInButton.isDisplayed());

        await expect(logo).toBeDisplayed();
        await expect(signInButton).toBeDisplayed();
    });
});
