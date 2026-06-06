const{test,expect}=require('@playwright/test')

//window Size
test.use({viewport:{width:1400, height:700}})

test("DropDown menu testing", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("//*[@id='name']").type("Nitin")

    await page.locator("//*[@id='email']").type("nk@gmail.com")

    await page.locator("//*[@id='password']").type("123456789")

    await page.locator("//*[@id='state']").selectOption({value:"Goa"})

    //await page.waitForTimeout(3000)

    await page.locator("//*[@id='state']").selectOption({label:"Bihar"})

    //await page.waitForTimeout(3000)

    await page.locator("//*[@id='state']").selectOption({index:8})


    //List
    const state= await page.locator("//*[@id='state']").textContent()

    console.log("Here is the list of state name "+state)


   
})
