import {test} from "@playwright/test"
test.only("keyboard actions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("#name").click();
    await page.waitForTimeout(3000);
    await page.keyboard.insertText("Aditya");
    await page.keyboard.down('Space');     //press and hold the space only for one time
    await page.keyboard.up('Space');       //release the space button 
    await page.keyboard.down('S');
    await page.keyboard.up('S');
    await page.keyboard.press("Tab");      //use tab key in keyboard
    await page.keyboard.insertText("abc@gmail.com");
    await page.keyboard.press("Control+A");  //here we can also use combination of ther keys ctrl+a or shift+alt+a whatever
    await page.keyboard.press("Control+C");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Control+V");
   
})

test("scroll through keyboard",async({page})=>{
    await page.goto("https://www.amazon.in/");
    for(let i=0; i<=12; i++){
        await page.keyboard.press("ArrowDown");   //usin arrow down also we can scroll the browser
                            }
   for(let i=0; i<=6; i++){
        await page.keyboard.press("ArrowUp");
                          }
    })