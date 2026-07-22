import {test,expect} from '@playwright/test'

test("dropdown",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //await page.locator('//select[@id="country"]').selectOption("United Kingdom") -- //based on text
    //await page.locator('//select[@id="country"]').selectOption({value:"uk"}) ---based on value
    await page.locator('//select[@id="country"]').selectOption({index:2})  //--based on index

    // await page.pause()

})

test("multi-select dropdown",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//select[@id="colors"]').selectOption(["Red","Blue","Yellow"])

    // await page.pause()
}) 

