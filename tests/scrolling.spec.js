import {test} from "@playwright/test"

//vertical scroll
test("vertical scrolling",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0,2000)
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0,-2000)
    await page.waitForTimeout(2000);
})
//horizontal scroll
test("horizontal scrolling",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal");
    await page.waitForTimeout(2000);
    await page.mouse.wheel(3000,0)
    await page.waitForTimeout(2000);
    await page.mouse.wheel(-3000,0)
    await page.waitForTimeout(2000);
})

//how to scroll till particular element
test("scroll till element",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.waitForTimeout(2000);
    await page.locator("//input[@type='checkbox']").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);

})
//1st approach using mouse actions
test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0");
    await page.waitForTimeout(2000);
    await page.locator("//div[text()='Drag Me']").hover(); // mouse on element
     await page.waitForTimeout(2000);  
    await page.mouse.down();         //click and hold the mouse
    await page.mouse.move(400,500);   //moving the lement by providing x and y coordinate
    await page.waitForTimeout(2000);
    await page.mouse.up();  //up is used to release the mouse hold

})

//drag and drop in particular place using mouse actions
test("drag and drop in particular place",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
    await page.waitForTimeout(2000);
    await page.locator("//div[text()='Mobile Charger']").hover(); // mouse on element
     await page.waitForTimeout(2000);  
    await page.mouse.down();         //click and hold the mouse
    await page.locator("//div[text()='Mobile Accessories']/..").hover();  //moving the mouse on target elent where i have to drop
    await page.waitForTimeout(2000);
    await page.mouse.up();  //up is used to release the mouse hold
    await page.waitForTimeout(2000);

})

//drag and drop by using x and y corrdinate boundingbox method
test("drag and drop using bounding box method",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
    await page.waitForTimeout(2000);
    await page.locator("//div[text()='Mobile Charger']").hover(); // mouse on element
     await page.waitForTimeout(2000);  
    await page.mouse.down();         //click and hold the mouse
    const box=await page.locator("//div[text()='Mobile Accessories']/..").boundingBox(); //taking x and y coordinate using boundingBox method
    await page.waitForTimeout(2000);
    await page.mouse.move(box.x,box.y);  //up is used to release the mouse hold in particular x and y coordinate location
    await page.mouse.up();
    await page.waitForTimeout(2000);

})

//using dragto method 
test("Dragto",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
    await page.waitForTimeout(2000);
    let source=page.locator("//div[text()='Mobile Charger']");
    const target=page.locator("//div[text()='Mobile Accessories']/..");
    source.dragTo(target);
    await page.waitForTimeout(3000);


})