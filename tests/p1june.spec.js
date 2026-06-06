const{test,expect}=require('@playwright/test')

test("June 6 practice", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/")

    await page.locator("//*[@class='navbar-menu-links']").click()
    
    await page.locator("(//*[@class='nav-menu-item'])[3]").click()

    await page.locator("//*[@class='subLink']").click()

    await page.locator("//*[@name='name']").fill("HeyNitinGupta")

    await page.locator("//*[@name='email']").fill("nitin@gmail.com")

    await page.locator("//*[@name='password']").fill("789632111145")

    await page.locator("(//*[@class='interest'])[8]").click()

    await page.locator("(//*[@class='interest'])[7]").click()

    //Dropdown

    await page.locator("//*[@id='state']").click()

    await page.locator("//*[@id='state']").selectOption({label: "Bihar"})

    await page.locator("//*[@name='hobbies']").selectOption(["Singing", "Dancing"])


})