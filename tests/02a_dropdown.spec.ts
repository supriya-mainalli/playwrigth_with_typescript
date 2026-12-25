import { test, Locator, expect } from '@playwright/test'

test.describe('Validate Dropdowns testcases', () => {
    test.beforeEach('open browsers', async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
        await expect(page).toHaveTitle(/Automation/)
        expect(page.getByText('AutoPlay'))
    });

    test('Select single dropdowns', async ({ page }) => {
        const countryDropdown = page.locator('#country')
        await expect(countryDropdown).toBeVisible()
        await expect(countryDropdown).toHaveValue('india')

        // select by label
        await countryDropdown.selectOption({ label: 'UK' })
        await expect(countryDropdown).toHaveValue('uk')

        //select by value
        await countryDropdown.selectOption({ value: 'usa' })
        await expect(countryDropdown).toHaveValue('usa')

        //select by index
        await countryDropdown.selectOption({ index: 3 })
        await expect(countryDropdown).toHaveValue('germany')

        // assert dropdown counts
        const countryCount = page.locator('#country>option')
        await expect(countryCount).toHaveCount(5)

        // Check if germany is present in the list
        const optionList = await countryCount.allTextContents()
        expect(optionList).toContain("USA")

        console.log(optionList) //[ 'India', 'USA', 'UK', 'Germany', 'France' ]

        for (const option of optionList) {
            console.log('The country is:', option)

        }
    });

    test('Multi select dropdowns', async ({ page }) => {
        const multidropdown = page.locator('#colors')
        await expect(multidropdown).toBeVisible()

        // validate if default value is selected
        await expect(multidropdown).toHaveValue('blue')

        //select multiple options by label
        await multidropdown.selectOption([{ label: 'Red' }, { label: 'Green' }, { label: 'Yellow' }])
        await expect(multidropdown).toHaveValues(['red', 'green', 'yellow'])

        //select multiple options by value
        await multidropdown.selectOption([{ value: 'red' }, { value: 'green' }, { label: 'Yellow' }])
        await expect(multidropdown).toHaveValues(['red', 'green', 'yellow'])

        //select multiple options by index

        await multidropdown.selectOption([{ index: 0 }, { index: 1 }, { index: 2 }])
        await expect(multidropdown).toHaveValues(['red', 'blue', 'green'])

        const lists = (await multidropdown.locator('option').allTextContents())
            .map(text => text.trim());
        console.log(lists)
        const sortedList = [...lists].sort()
        console.log('the sorted list is', sortedList)
        console.log('the original list is', lists)
    });

    test('Sorted array dropdown validations', async ({ page }) => {
        const fruitList = page.locator('#sorted option')
        let originalList = await fruitList.allTextContents()

        expect(originalList).toEqual([...originalList].sort())
    })
})
