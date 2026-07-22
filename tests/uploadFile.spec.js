import {test,expect} from "@playwright/test"

test("upload single file",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[@id="singleFileinput"]').setInputFiles("C:/Users/ADMIN/Downloads/declan-sun-XNnJH5GBcbw-unsplash.jpg")

    await page.locator('//button[contains(text(),"Single file"]').click()

    await expect(page.locator('//p[@id="singleFilestatus"]')).toContainText("Single file selected: declan-sun-XNnJH5GBcbw")

    // await page.pause()
})

test("Multiple file upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[@id="multipleFilesInput"]').setInputFiles("C:/Users/ADMIN/Downloads/image.one.jpg","C:/Users/ADMIN/Downloads/image.two.jpg")

    await page.locator('//button[text()="Upload Multiple Files"]').click()

    await expect(page.locator('//p[@id="multipleFilesStatus"]')).toContainText("Multiple files selected:")

    // await page.pause()
})


test("file download",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/download")

    const[download]=await Promise.all([
        page.waitForEvent('download'),
        page.locator('//a[text()="sample-upload.txt"]').click()
    ])
    
    const filePath="C:\Users\ADMIN\Downloads\sample-upload (1).txt"
    await download.saveAs('filepath')
})