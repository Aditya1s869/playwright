import {test} from "@playwright/test"
import { log } from "console";
import fs from "fs"
let data=fs.readFileSync("C:/Users/DELL/OneDrive/Desktop/playwright (1)/TestData/JsonValidInvalid.json")
let data1=JSON.parse(data)
test("inside array we have json object",async({page})=>{
    for(let element of data1){
        let url=element.url;
        let username=element.username;
        let pass=element.passWord;
        await page.goto(url);
        await page.locator("#username").fill(username);
        await page.locator("#password").fill(pass)
        await page.locator("#submit").click();
        let title=await page.title();
        if(title=="Logged In Successfully | Practice Test Automation"){
            console.log("valid Credentials");
            
        }else { console.log("invalid credentials");
      }
    }
 });
