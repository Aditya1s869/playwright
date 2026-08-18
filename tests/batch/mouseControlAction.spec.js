import {test} from "@playwright/test"
//left click and default click
test("left click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    await page.locator("#btn").click();
    await page.waitForTimeout(3000)
})

//right click
test("right click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
    await page.locator("#btn_a").click({button:"right"});
    await page.locator("//div[text()='Yes']").click();
    await page.waitForTimeout(3000);
})

//double click
test("double click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    //await page.locator('#btn_a').click({clickCount:2});
    await page.locator('#btn_a').dblclick();
    await page.waitForTimeout(3000);

})

test("disable and hidden",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4");
    await page.locator("#submit").click({force:true});
    //await page.locator("#submit").dispatchEvent('click');
     await page.waitForTimeout(5000);

})

test("down and up",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
    await page.locator("#circle").click({clickCount:2});
    await page.mouse.down();
    await page.waitForTimeout(3000);
    await page.mouse.up();
    await page.waitForTimeout(3000);
})

test.only("hover and move",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0")
    await page.locator(".w-5.h-5.mt-5.ml-3.cursor-pointer").hover();
    await page.waitForTimeout(5000);
    await page.mouse.move(400,500)
    await page.waitForTimeout(5000)

})