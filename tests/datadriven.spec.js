import {test,expect} from '@playwright/test'
import login from './test-data/login.json'

test("login orangehrm",async({page})=>{
    
    await page.goto("https://opensource-demo.orangehrmlive.com/")

    await page.setViewportSize({width:375,height:667})

    await expect(page.getByAltText('company-branding')).toBeVisible()
    await page.getByPlaceholder('username').fill(login.username)
    await page.getByPlaceholder('password').fill(login.password)   //in login.json it is keys and values

    await page.getByRole("button",{name:"Login"}).click()

    // await page.pause()

})