import { test, expect, Locator } from '@playwright/test'

test('Test dynamic dropdowns', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    expect(page.getByAltText('company-branding')).toBeVisible()

    const username_field = page.getByPlaceholder('Username')
    await username_field.fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button', { name: 'Login' }).click()

    const pim_field = page.getByText('PIM')
    await expect(pim_field).toBeVisible()
    await pim_field.click()

    //click on job title
    const job_title = page.locator('.oxd-select-text-input').nth(2)
    await job_title.click()

    const dropdown_field = page.locator("div[role='option']>span")
    await expect(dropdown_field.first()).toBeVisible()

    const count_d = await dropdown_field.count()
    console.log('the count is ', count_d)

    const dropdown_text = await dropdown_field.allTextContents()
    console.log(dropdown_text)

    for (let i = 0; i < count_d; i++) {
        let dropdown_text = await dropdown_field.nth(i).textContent()
        if (dropdown_text == 'Chief Technical Officer') {
            await dropdown_field.nth(i).click()
            console.log('clicked on Chief Technical Officer dropdown')
            break
        }

    }

    //  second way of for loops with .all()
    // const dropdown_field_array = await dropdown_field.all()

    // for (const option of dropdown_field_array) {
    //     if (await option.innerText() == 'Chief Technical Officer') {
    //         await option.click()
    //         console.log('clicked on Chief Technical Officer dropdown')
    //         break
    //     }
    // }

    //verify that Chief technical officer is selected
    await expect(job_title).toHaveText('Chief Technical Officer')
})