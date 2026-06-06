const {test, expect} =require('@playwright/test')

test("My first test",async function({page}) {
    
    expect(12).toBe(12)

})


test("My second test",async function({page}) {
    
    expect(20).toBe(10)

})


test ("My third test",async function({page}) {

    expect(1.0).toBe(1.0)
    
})

test.only("My fourth test", async function ({page}) {

    expect("Nitin Gupta").toContain("Nitin")
    
})