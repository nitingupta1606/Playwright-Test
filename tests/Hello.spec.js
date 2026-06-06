const{test, expect}=require('@playwright/test')

//test.use({viewport:{height: 1400, width: 700}})

//SS, Login, logout
test.skip("hello", async function ({page}) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").type("Admin") //type

    await page.locator("//*[@name='password']").type("admin123")

    await page.locator("//*[@type='submit']").click()

    await page.waitForTimeout(4000) //timeout

   // await page.screenshot({path: 'F:/Playwright/abc.png', fullPage: true}) //ss

  

   await page.locator("//*[@class='oxd-userdropdown-img']").click()

   await page.locator("//*[@class='oxd-dropdown-menu']//li[4]").click()
    
})

//Dropdown menu
test.skip("Practice 2", async function ({page}) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("//*[@id='state']").selectOption("Goa") //dropdown

    await page.locator("//*[@id='hobbies']").selectOption(["Reading", "Swimming"]) //Multiple selection
    

    await page.waitForTimeout(2000)

})

//Mouse hover + Keyboard

test.skip("Mouse and Keyboard action", async function ({page}) {

    await page.goto("https://www.amazon.in/")

    await page.locator("//*[@class='layoutToolbarPadding']//div[2]/a").hover()

    await page.locator("//*[@id='nav-al-signin']//div[1]/a[1]/span").click()

    

    await page.locator("//*[@id='ap_email_login']").type("Nitin@gmail.com")
    await page.waitForTimeout(2000) 
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Backspace")


    
})


//File Upload

test.skip("File uploading", async function ({page}) {

    await page.goto("https://automationtesting.co.uk/fileupload.html")

    await page.locator("//*[@type='file']").setInputFiles("C:/Users/nitin/OneDrive/Pictures/dell-gaming-g-series-wallpaper-g3-blue.jpg")

    await page.locator("//*[@type='submit']").click()

    await page.waitForTimeout(3000)
    
})


//Alert
test("Alert", async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    
    page.on('dialog', async (Alert) =>{

        await Alert.accept("Hello Bro")

    })
    
    await page.locator("//*[text()='Click for JS Prompt']").click()

    await page.waitForTimeout(2000)
    
})

