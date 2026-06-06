const{test, expect}=require('@playwright/test')

test.use({viewport: {width: 1500, height: 800}})

test("This is for practice", async function ({page}) {


    //Practice 1

    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    // await page.getByPlaceholder('username').type("Admin")

    // await page.locator("//*[@name='password']").type("admin123")

    // await page.waitForTimeout(3000)

    // await page.locator("//*[@type='submit']").click()


    // Practice 2

     await page.goto("https://freelance-learn-automation.vercel.app/signup")


     await page.locator("//*[@id='state']").selectOption({value: 'Bihar'})

     const state =await page.locator("//*[@id='state']").textContent()

     console.log("State names are here "+ state)

     await page.waitForTimeout(5000)






    
})