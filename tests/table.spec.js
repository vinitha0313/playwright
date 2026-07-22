import {test,expect, chromium} from "@playwright/test"

test("webtable",async({page})=>{     //td--table data, tr--table row

    await page.goto('https://testautomationpractice.blogspot.com/')

    const column=page.locator('//table[@id="productTable"]/thread/tr/th')
    const rows=page.locator('//table[@id="productTable"]/tbody/tr')

    console.log("column count :",await column.count());
    console.log("rows count :",await rows.count);
    
    //single

    // await page.locator('//table[@id="productTable"]/tbody/tr/td[text()-"tablet"]/following-sibling::td/child::input[@type="checkbox"]').check()

    // const locat=await rows.filter({
    //     has:page.locator("td"),
    //     hasText:"Tablet"
    // })
    
    // await locat.locator('//input[@type="checkbox"]').check()

    // await page.pause()

    // multiple

    let name=["Laptop","Tablet ","Smartwatch"]

    for(let i of name){
        await  page.locator(`//table[@id="productTable"]/tbody/tr/td[text()="${i}"]/following-sibling::td/child::input[@type="checkbox"]`).check()
    }

    // const locat=await rows.filter({
    //     has:page.locator("td"),
    //     hasText:/Laptop|Tablet|Smartwatch/
    // })

    // const checkLocate=await locat.all()

    // for(let i of checkLocate){
    //     await i.locator('//input[@type="checkbox"]').check()
    // }

    await page.pause()


})