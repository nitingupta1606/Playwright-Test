const{test, expect} =require('@playwright/test')

test('Practice for uploading the files', async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/upload")

    //for single file uploading

    await page.locator("//*[@id='file-upload']").setInputFiles("C:/Users/nitin/OneDrive/Desktop/Qstn in interview.txt")

    await page.locator("//*[@id='file-submit']").click()

    expect (await page.locator("//div//h3")).toHaveText("File Uploaded!")


    //For multiple file uploading

    await page.locator("//*[@id='file-upload']").setInputFiles(['C:/Users/nitin/OneDrive/Desktop/Qstn in interview.txt', 'C:/Users/nitin/OneDrive/Desktop/skill.txt'])

    
    
})