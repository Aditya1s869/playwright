import {test} from "@playwright/test"
import fs from "fs"
let datafile=fs.readFileSync("C:/Users/DELL/OneDrive/Desktop/playwright (1)/TestData/jsonData.json")
let d=JSON.parse(datafile);
let greet=d.Greet;
test("single data by json", async({page})=>{
     console.log(greet);
     //page.get
     
})