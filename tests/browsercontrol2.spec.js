import {test,expect, chromium} from "@playwright/test"
test("browser controls cookies",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    console.log(await context.cookies());
    await page.goto("https://www.google.com")
    console.log(await context.cookies());
    

})

test("chromeinstance",async()=>{
    let browser=await chromium.launch();
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://ShoppersStack.com")
    await page.screenshot({path:"ScreenShot/scr.png"})
    let time= await new Date().getTime();
    await page.screenshot({path:`ScreenShot/-page-${time}.png`});
})

test.only("screenshot2",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    
    await page.waitForTimeout(3000)
    await page.screenshot({path:"Screenshot1/scrn.png"});

})