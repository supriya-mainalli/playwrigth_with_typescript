import { test, expect } from '@playwright/test';

test.describe('Data entry forms', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay');
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay');

    });

    test('Page validations', async ({ page }) => {
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });

    test('Name and email validations', async ({ page }) => {
        const namefield = page.getByLabel('name')
        await expect(namefield).toBeVisible()
        await expect(namefield).toBeEnabled()
        await namefield.fill('Supriya')
        expect(namefield).toHaveValue('Supriya')

        const emailfield = page.getByLabel('email');
        await expect(emailfield).toBeVisible()
        await expect(emailfield).toBeEnabled()
        await emailfield.fill('test@gmail.com')
        await expect(emailfield).toHaveValue('test@gmail.com')
    })

    test('Multiline address validations', async ({ page }) => {
        const address = page.getByLabel('Address')
        await expect(address).toBeVisible()
        await expect(address).toBeEnabled()
        await address.fill('123 Main road\n Delhi')
        expect(address).toHaveValue('123 Main road\n Delhi')
    })

    test('Validate Radio buttons', async ({ page }) => {
        const female_button = page.getByLabel('Male', { exact: true });
        await expect(female_button).toBeVisible();
        await expect(female_button).toBeEnabled();
        await female_button.check();
        await expect(female_button).toBeChecked(); //negation
        await expect(page.getByLabel('Female', { exact: true })).not.toBeChecked();
    })

    test.only('Validate single checkbox, multicheck', async ({ page }) => {
        const sun_button = page.getByLabel('Sun')
        await sun_button.check()
        await expect(sun_button).toBeChecked()
        await sun_button.uncheck()
        await expect(sun_button).not.toBeChecked()

        // test all checkbox and validate assertions
        let allDays: Array<string> = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

        for (const day of allDays) {
            const week = page.getByLabel(day)
            await week.check()
            await expect(week).toBeChecked()

        }

    })
});
