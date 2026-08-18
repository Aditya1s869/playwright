import {test} from "@playwright/test"

test("locators",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator("#username").fill("student");
    await page.locator("#password").fill("student");
    await page.locator(".btn").click


})