import {test} from "@playwright/test"
import fs from "fs"
let data=fs.readFileSync("C:/Users/DELL/OneDrive/Desktop/playwright (1)/TestData/ValidAndInvalid.json")
data= JSON.parse(data)
test("",async({page})=>{

for(let d of data.valid){
 await page.goto(d.url);
        await page.locator("#username").fill(d.username);
        await page.locator("#password").fill(d.passWord);
        await page.locator("#submit").click();
        let title=await page.title();
        if(title=="Logged In Successfully | Practice Test Automation"){
            console.log("valid Credentials");
        }
             else { console.log("invalid credentials")};
            }
        for(let d of data.invalid){
        await page.goto(d.url);
        await page.locator("#username").fill(d.username);
        await page.locator("#password").fill(d.passWord)
        await page.locator("#submit").click();
        let title=await page.title();
        if(title=="Logged In Successfully | Practice Test Automation"){
            console.log("valid Credentials");
            
        }else { console.log("invalid credentials");
        }
    }})

//to avoid the code duplication we are using another approach 
//if you are having an object with different keys which is holding diffrent array of multiple object
//insted of directly coming to valid and invalid and itterating over its arrays you can directly iterate over the object and for each key 
//again you can itterate over the array
//so how can you do that

test.only("for in approach",async({page})=>{
    for(let keys in data){
        //console.log(keys);
        for(let d of data[keys]){
            await page.goto(d.url)
             await page.locator("#username").fill(d.username);
        await page.locator("#password").fill(d.passWord)
        await page.locator("#submit").click();
        let title=await page.title();
        if(title=="Logged In Successfully | Practice Test Automation"){
            console.log("valid Credentials");
            
        }else { console.log("invalid credentials")}
      }
    }
})
