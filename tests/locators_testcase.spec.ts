import { test, expect, Page, Locator } from '@playwright/test';

test('My first locator test', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")

    let title: string = await page.title()
    console.log('The title is', title)
    await expect(page).toHaveTitle(/Testing/)

    // 1. getByRole
    const primary_button: Locator = page.getByRole('button', { name: 'Primary Action' })
    await expect(primary_button).toBeEnabled()

    const checkbox_01: Locator = page.getByRole('checkbox', { name: 'Accept terms' })
    await expect(checkbox_01).toBeEnabled()
    checkbox_01.click()
    await expect(checkbox_01).toBeChecked()

    // 2. getByText
    const textContents = page.getByText('This paragraph contains some ')
    await expect(textContents).toBeVisible()

    //getByLabel for some reason not working

    //3. getByPlaceholder
    const placeholder01: Locator = page.getByPlaceholder('Enter your full name')
    await expect(placeholder01).toBeVisible()
    await placeholder01.fill('Supriya M')

    // 4. getByTitle
    const title01: Locator = page.getByTitle('Home page link')
    await expect(title01).toBeVisible()
    await expect(title01).toHaveText('Home')
    await expect(title01).toContainText('Ho')

    //4. getByAltTxt
    const logoImage: Locator = page.getByAltText('logo image')
    await expect(logoImage).toBeVisible()

    //5. getByTestId
    const testIds: Locator = page.getByTestId('product-name')
    await expect(testIds).toBeVisible()
    await expect(testIds).toHaveText('Product A')

});