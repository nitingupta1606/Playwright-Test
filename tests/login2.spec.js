const{test,expect}=require('@playwright/test')

const td= require('../Pages/Loginp')

test("login2", async function ({page}) {


    await page.goto("https://freelance-learn-automation.vercel.app/login");

    const lp= new td(page)

    await lp.logintoapplication()
    
})