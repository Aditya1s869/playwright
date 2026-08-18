import {test} from "@playwright/test"
//left and default click
test("left click",async({page})=>{
    //click  or default click that is left click
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    await page.locator('#btn').click();
    await page.waitForTimeout(2000);
})

//right click

test("right click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1");
    await page.locator("#btn_a").click({button:'right'});
    await page.locator("//div[.='Yes']").click();
    await page.waitForTimeout(2000);

})

//double click
test("Double click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    //await page.locator("#btn_a").click({clickCount:2});
    await page.locator("#btn_a").dblclick();
    await page.waitForTimeout(2000);

})

//disable and hidden
test("Disable and hidden",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    //await page.locator("#submit").click({force:true});
    await page.locator("#submit").dispatchEvent('click');
    await page.waitForTimeout(2000);

})


//down and up 
test("Down up",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
    //await page.locator("#btn_a").click({clickCount:2});
    await page.locator("#circle").hover();
    await page.mouse.down();
    await page.waitForTimeout(4000);
    await page.mouse.up();
    await page.waitForTimeout(4000);

})

//hover and move the mouse away
test("hover and move",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0");
    await page.locator(".ml-3").hover();
    await page.waitForTimeout(5000);
    await page.mouse.move(400,500)
    await page.waitForTimeout(5000);
    //await page.locator(".ml-3").click({modifiers:["Shift"]})

})
