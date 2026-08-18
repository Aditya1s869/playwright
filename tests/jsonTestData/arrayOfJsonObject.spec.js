import {test} from "@playwright/test"
import fs from "fs"
let data=fs.readFileSync("C:/Users/DELL/OneDrive/Desktop/playwright (1)/TestData/ArrayOfJsonObject.json");
let datafile=JSON.parse(data);
test("Array Of Json Object",async({page})=>{
    datafile.forEach(Element => {
        
        console.log(Element.Greet);
        
        
    });
})