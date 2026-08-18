import {test} from "@playwright/test"
import { log } from "node:console";
test("elementConrols",async({browser,browserName})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");

    //fill
    await page.getByPlaceholder("Enter your name").fill("Aditya Singh");
    //type
    await page.getByPlaceholder("Enter Your Email").type("zxcv@gmail.com")
    //click
    await page.getByRole("textbox",{name:"password"}).type("zxcvbnm@123")
    //await page.locator("//button[@type='submit']").click();
    await page.getByRole('button',{text:"Register"}).click();
    let text=await page.locator("//section[text()='Radio Button']").innerText();
    console.log(text);
    let value=await page.getByPlaceholder("Enter Your Email").inputValue();
    console.log(value);
    let alltext=await page.locator("//section[@class='poppins text-[14px]']").allTextContents();
    console.log(alltext);
    // await page.locator("//section[text()='Dropdown']").click()
    // let attvalue=await page.getByLabel("Male").getAttribute("name");
    // console.log(attvalue);
    
    
    
    
    await page.pause(3000);
})