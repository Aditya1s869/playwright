import {test} from "@playwright/test"
test("data-test",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.saucedemo.com/");
    await page.getByTestId("password").fill("kjndejicnejcjke");
})