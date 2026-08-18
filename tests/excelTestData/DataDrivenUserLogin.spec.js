import {test} from "@playwright/test"
import excel from "exceljs"

test("login with multiple data",async({page})=>{
    let filePath="C:/Users/KITTY/OneDrive/Desktop/playwright/TestData/testdata.xlsx"
    let book = new excel.Workbook();
    await  book.xlsx.readFile(filePath);
    let sheet=book.getWorksheet("Sheet1");
    let allData=[];
    for(let r=2; r<=sheet.actualRowCount; r++){
        console.log("Iteration:", r);
        let row=sheet.getRow(r);
        const url=row.getCell(1).toString();
        const usn=row.getCell(2).toString();     //if i am passing value here it is not giving me output properly why
        const pwd=row.getCell(3).toString();
        allData.push({url:url,usn:usn,pwd:pwd});
    }
        console.log(allData);                    
     for(let ele of allData){
        await page.goto(ele.url);
        page.getByRole('link',{name:'Log in'}).click({modifiers:["Control"]});
        await page.getByLabel('Password:').fill(ele.pwd);
        await page.getByLabel('Email:').fill(ele.usn);
        await page.locator('.button-1.login-button').click();
        await page.waitForTimeout(3000);
        await page.close();
        
        
     }

})