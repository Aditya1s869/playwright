import {test} from "@playwright/test"

test("Wait for event",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
await page.locator("#writeArea").fill("I am downloading the file");
      let [downloadFile]= await Promise.all([
         
         page.waitForEvent("download"),
         page.locator('#downloadButton').click()
       

   ])
   console.log(await downloadFile.path());
   
})