import {test} from "@playwright/test"
test("element screenshot",async({page})=>{
    await page.goto("https://www.google.com")
    await page.getByRole('link',{name:'Gmail'}).screenshot({path:"Scr/logo.png"});
    await page.screenshot({path:"Scr/page.png"})

})