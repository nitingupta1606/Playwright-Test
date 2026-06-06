const{test, expect}=require('@playwright/test')

//It will directly handle the alert and click on the OK button

test.skip("Handling alert", async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")



    await page.locator("//*[text()='Click for JS Alert']").click()

    
    
})


test.skip('Handle Alert', async function ({page}) {


    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog', async (Alert) =>{

        //To verify alert box

        // expect(Alert.type()).toContain("alert")

        //for accepting 
        //await Alert.accept()

        //for dismiss
        //await Alert.dismiss()

        //for sending the text on Alertbox

        await Alert.accept('Hello Nitin')

    })

    await page.locator("//*[text()='Click for JS Prompt']").click()

    await page.waitForTimeout(5000)
    
})

test('Handling Alert', async function ({page}) {


    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")


    page.on('dialog', async (Alerts) =>{

        await Alerts.accept()  //Accept

        await Alerts.dismiss() //Dismiss

        await Alerts.accept('Hello Nitin') //sending the text

        console.log(Alerts.message());  //Printing Alert Message
        
    })

    await page.locator("//*[text()='Click for JS Prompt']").click()
    
})
