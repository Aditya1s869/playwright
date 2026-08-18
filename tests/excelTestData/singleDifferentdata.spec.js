import {test} from "@playwright/test"
import fs from "fs"
//let data=fs.readFile("C:/Users/KITTY/OneDrive/Desktop/playwright/TestData/pomdata.json")
data=JSON.parse(data);
test("",async({page})=>{
    await page.goto(data.url)

})