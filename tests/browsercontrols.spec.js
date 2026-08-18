import {test} from "@playwright/test"

test("browser control",async({page})=>{

    await page.goto("https://ShoppersStack.com");
    await page.setViewportSize({width:200,height:200});
    let size=await page.viewportSize();
    console.log(size);
    let title=await page.title();
    console.log(title);
    console.log(await page.url());
    console.log()
    
    
    
    

})