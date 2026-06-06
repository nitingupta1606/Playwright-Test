const{test, expect}=require('@playwright/test')

test("Mouse hover action", async function ({page}) {

    await page.goto("https://www.amazon.in/")

    await page.locator("//*[@id='nav-link-accountList']").hover()

    await page.waitForTimeout(2000)

    await page.locator("//*[@class='nav-action-inner']").click()

    await page.locator("//*[@id='ap_email_login']").type("nitingupta1606@gmail.com")

    await page.locator("//*[@type='submit']").click()


})