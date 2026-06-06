const{test,expect}=require('@playwright/test')

test.use({viewport:{ width: 1500, height: 700}})

test("Verify Error Message", async function ({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    
    console.log(await page.viewportSize().height)
    console.log(await page.viewportSize().width)

    await page.getByPlaceholder("Username").type("Admin")

    await page.locator("//*[@type='password']").type("Admin")

    await page.locator("//button[@type='submit']").click()

    const errormessage= await page.locator("//*[contains(@class, 'alert-content-text')]").textContent()
    
    console.log("Error message is  "+ errormessage);

    expect(errormessage.includes("Invalid")).toBeTruthy();

})