const{test,expect}=require('@playwright/test')

const testdata=JSON.parse(JSON.stringify(require("../testdata.json")))

test("Reading the data from the JSON file", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/login")
    
    await page.locator("//*[@type='email']").fill(testdata.Username)
    await page.locator("//*[@type='password']").fill(testdata.Password)

    await page.waitForTimeout(3000)
})