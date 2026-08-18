import {test} from "@playwright/test"
import LoginPage from "../../Page Object Model/LoginPage.page.js";
import Logindata from "../../TestData/pomdata.json"
test("Basic Pom",async({page})=>{
    // let context=await browser.newContext();
    // let page=await context.newPage();
    

    let Login=new LoginPage(page);
    
    let url=Logindata.url
    let username=Logindata.username
    let Password=Logindata.pass
     
    await page.goto(url)
    await Login.usernameTxtField.fill(username);
    await Login.PasswordTxtField.fill(Password);
    await Login.SubmitButton.click();
    await page.waitForTimeout(4000);
    await Login.logoutBtn.click()
})