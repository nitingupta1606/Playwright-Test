const{test, expect}=require('@playwright/test')

test("Keyboard Action", async function ({page}) {

    await page.goto("https://www.amazon.in/")

    await page.waitForTimeout(2000)

    await page.locator("//*[@type='text']").type("Water Bottle")

    //await page.keyboard.press('Enter')

    await page.keyboard.press('Control+A')

    await page.keyboard.press('Backspace')



    
})

