//playwright - test runner {framework} inspect== tag name-pink/text-black
//default timing script-30sec----assertion timimg 5sec
////a[contains(@aria-label,"Revamp your home")]/child::span/child::span[text()="Explore all" and @class="a-truncate-cut"]
// import {test,expect} from "@playwright/test"

// test("login for facebook",async({page})=>{
//     await page.goto("https://www.facebook.com/")

//     await page.locator('[name="email"]').fill("example@gmail.com")

//     await page.locator('[type="password"]').fill("password")

//     await page.locator('[aria-label="Log in"]').click()

//     await page.waitForTimeout(5000)

// })

//xpath  types-absolute path starts from root and /...relative path starts with //

import {test,expect} from "@playwright/test"

// test("login for facebook using xpath",async({page})=>{
//     await page.goto("https://www.facebook.com/")

//     await page.locator('//input[@name="email"]').fill("example@gmail.com")

//     await page.locator('//input[@type="password"]').fill("password")

//     await page.locator('//div[@aria-label="Log in"]').click()

//     await page.waitForTimeout(5000)

// })

// built in locators

test("login using built-in-locators",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/")

    await expect(page.getByAltText('company-branding')).toBeVisible()
    await page.getByPlaceholder('username').fill("Admin")
    await page.getByPlaceholder('password').fill("admin123")

    await page.getByRole("button",{name:"Login"}).click()

    // await page.pause()

})