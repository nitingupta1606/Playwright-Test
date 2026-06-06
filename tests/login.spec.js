const{test, expect}= require('@playwright/test') 

test("Login Test", async function ({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").type("Admin")

    await page.locator("//*[@type='password']").type("admin123")

    await page.locator("//button[@type='submit']").click()

    await expect(page).toHaveURL(/dashboard/);

    await page.getByAltText("profile picture").first().click()

    await page.locator("//*[text()='Logout']").click()

    await expect(page).toHaveURL(/login/)

    
})