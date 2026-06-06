const{test, expect}=require('@playwright/test')

const Login= require("../Pages/loginpage")

test('Login to application', async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/login");

    const lp = new Login(page)

    await lp.logintoapplication()

    await page.pause()
    
})