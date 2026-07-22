// import {test,expect} from "@playwright/test"

// test("login for OrangeHRM",async({page})=>{
//     await page.goto("https://opensource-demo.orangehrmlive.com/")

//     await page.locator('[name="username"]').fill("Admin")

//     await page.locator('[type="password"]').fill("admin123")

//     await page.locator('[type="submit"]').click()

//     await page.waitForTimeout(5000)

// })

// import {test,expect} from "@playwright/test"

// test("login for OrangeHRM using xpath",async({page})=>{
//     await page.goto("https://opensource-demo.orangehrmlive.com/")

//     await page.locator('//input[@name="username"]').fill("Admin")

//     await page.locator('//input[@type="password"]').fill("admin123")

//     await page.locator('//button[@type="submit"]').click()

//     await page.waitForTimeout(5000)

// })

//Positive LogIn test

// import {test,expect} from "@playwright/test"

// test("Login for Practice Test Automation",async({page})=>{
//     await page.goto('https://practicetestautomation.com/practice-test-login/')

//     await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    
//     await page.locator('//input[@id="username"]').fill("student")
//     await page.locator('//input[@id="password"]').fill("Password123")
//     await page.locator('//button[@id="submit"]').click()
//     await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")
//     // await expect(page).toContainText("Logged In Successfully")
    

// })

// Negative username test

// import {test,expect} from "@playwright/test"

// test("Login for Practice Test Automation",async({page})=>{
//     await page.goto('https://practicetestautomation.com/practice-test-login/')

//     await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    
//     await page.locator('//input[@id="username"]').fill("incorrectUser")
//     await page.locator('//input[@id="password"]').fill("Password123")
//     await page.locator('//button[@id="submit"]').click()


// })


// Negative Password Test

// import {test,expect} from "@playwright/test"

// test("Login for Practice Test Automation",async({page})=>{
//     await page.goto('https://practicetestautomation.com/practice-test-login/')

//     await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    
//     await page.locator('//input[@id="username"]').fill("student")
//     await page.locator('//input[@id="password"]').fill("incorrectPassword")
//     await page.locator('//button[@id="submit"]').click()
//     await expect(page).toHaveText("Your password is invalid!")
// })



// import {test,expect} from "@playwright/test"

// test("simple alert",async({page})=>{
//     await page.goto('https://demo.automationtesting.in/Alerts.html')

//     page.on('dialog',async dialog=>{
//         console.log(dialog.message());
//         expect(dialog.message("I am an alert box!"))

//         await dialog.accept()
//     })

//     await page.locator('//button[@onclick="alertbox()"]').click()

//     await page.pause()
// })

// test("confirmation alert",async({page})=>{
//     await page.goto('https://demo.automationtesting.in/Alerts.html')

//     page.on("dialog",async confirm=>{
        
//         console.log(confirm.type());
//         console.log(confirm.message());
//         expect(confirm.message("Press a Button !"))

//         await confirm.accept()
       
//     })

//     await page.locator('//a[@href="#CancelTab"]').click()

//     await page.locator('//button[@onclick="confirmbox()"]').click()

//     await expect(page.locator('//p[@id="demo"]')).toHaveText("You pressed Ok")

//     await page.pause()
     
// })

// //frames
// import {test,expect} from "@playwright/test"

// test("handling frames",async({page})=>{
//     await page.goto('https://www.dezlearn.com/nested-iframes-example/')

//     const frame=await page.frames();

//     console.log("frame count :",frame.length);

//     for(let i of frame){
//         console.log("frame url :",i.url());
//     }

//     const iFrame=await page.frameLocator('//iframe[@id="parent_iframe"]')

//     page.on('dialog',async dialog=>{
        
//         console.log(dialog.message());
//         expect(dialog.message("Hooray..! You clicked the button from iframe 1"))

//         await dialog.accept()
//     })

//     await page.locator('//button[@id="u_5_5"]').click()

//     await page.pause()

// })


import {test,expect, chromium} from "@playwright/test"

// test.only("webtable",async({page})=>{     //td--table data, tr--table row

//     await page.goto('https://testautomationpractice.blogspot.com/')

//     const column=page.locator('//table[@id="productTable"]/thread/tr/th')
//     const rows=page.locator('//table[@id="productTable"]/tbody/tr')

//     console.log("column count :",await column.count());
//     console.log("rows count :",await rows.count);
    
    //single

    // await page.locator('//table[@id="productTable"]/tbody/tr/td[text()-"tablet"]/following-sibling::td/child::input[@type="checkbox"]').check()

    // const locat=await rows.filter({
    //     has:page.locator("td"),
    //     hasText:"Tablet"
    // })
    
    // await locat.locator('//input[@type="checkbox"]').check()

    // await page.pause()

    // multiple

    // let name=["Laptop","Tablet ","Smartwatch","Wireless Earbuds","Smartphone"]

    // for(let i of name){
    //     await  page.locator(`//table[@id="productTable"]/tbody/tr/td[text()="${i}"]/following-sibling::td/child::input[@type="checkbox"]`).check()
    // }

//     const locat=await rows.filter({
//         has:page.locator("td"),
//         hasText:/Laptop|Tablet|Smartwatch|Wireless Earbuds|Smartphone/
//     })

//     const checkLocate=await locat.all()

//     for(let i of checkLocate){
//         await i.locator('//input[@type="checkbox"]').check()
//     }

//     await page.pause()


// })

test("hover",async({page})=>{
    await page.goto("https://www.myntra.com/")

    await page.locator('//a[@data-group="women"]').hover()

    // await page.pause()
})

test("right click",async({page})=>{
    await page.goto("https://testkru.com/Elements/Buttons")

    await page.locator('//button[@name="rightClick"]').click({button:"right"})

    // await page.pause()
})


test("shopping",async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    await page.locator('//input[@id="user-name"]').fill("standard_user")
    await page.locator('//input[@id="password"]').fill("secret_sauce")
    await page.locator('//input[@id="login-button"]').click()
   
    await page.locator('//button[@name="add-to-cart-sauce-labs-backpack"]').click()
    await page.locator('//a[@class="shopping_cart_link"]').click()
    await page.locator('//button[@name="checkout"]').click()
    
    await page.locator('//input[@id="first-name"]').fill("Vinitha")
    await page.locator('//input[@id="last-name"]').fill("Vijayan")
    await page.locator('//input[@id="postal-code"]').fill("600070")
    await page.locator('//input[@id="continue"]').click()
   
    const price = page.locator('//div[@class="inventory_item_price"]');
    await expect(price).toHaveText('$29.99');
    await page.locator('//button[@id="finish"]').click()
    await expect(page.locator('//h2[@class="complete-header"]')).toHaveText("Thank you for your order!")

    await page.locator('//button[@id="react-burger-menu-btn"]').click()
    await page.locator('//a[@id="logout_sidebar_link"]').click()

    // await page.pause()

}) 