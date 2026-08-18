import {test} from "@playwright/test";
// test("Element control all",async({browser})=>{
//      let context=await browser.newContext();
//      let page=await context.newPage();
//      await page.goto("https://www.flipkart.com/");
//      let e=await page.locator("//div[contains(@class,'css-146c3p1')]").all();
//      console.log(e);
     

// })


test("spider",async({browser})=>{
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    //let a=await page.locator("//section[@class='poppins text-[14px]']").all();
   // console.log(a);
   await page.locator("#name").waitFor();
    let a=await page.locator("#name").isEnabled();
    console.log(a);
    
})