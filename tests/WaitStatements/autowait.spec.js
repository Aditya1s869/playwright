import {test} from "@playwright/test";
//test.use({actionTimeout:5000});  //this timeout we are setting for all the test all the method bydefault takin g 30 sec but we have setted the time now it will take only 5 sec 
test("autowait",async({browser})=>{
  //this is the autowait for this test only now all autowait method will not work for 30sec they will wait for 3sec only
   
   let context=await browser.newContext();
   let page=await context.newPage();
   await page.setDefaultTimeout(7000);
   await page.goto("https://practicetestautomation.com/practice-test-login/");
   await page.locator("#userna").fill("aditya"); //this is for this step only and this method only


})  //{timeout:2000}


//after autowait explain the ascenario 
//it fails mostly for multiple element 
// auttosuggestion
//before getting the text we shpould use exxplicitg wait we will make it wait for sec

//wait for element 
