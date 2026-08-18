import {test} from "@playwright/test";
test("fixturs",async({browser,browserName})=>{
    console.log(browserName);
    
    let context=await browser.newContext();
    let page=await context.newPage()
    await page.goto("https://flipkart.com")

})
