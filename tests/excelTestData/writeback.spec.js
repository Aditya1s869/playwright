import {test} from "@playwright/test"
import excel from "exceljs"
test("write back data",async({page})=>{
    let filePath="C:/Users/KITTY/OneDrive/Desktop/playwright/TestData/testdata.xlsx"
    let book=new excel.Workbook();
    await book.xlsx.readFile(filePath);
    let sheet=book.getWorksheet("Sheet4");
    if(!sheet) {sheet=book.addWorksheet("Sheet4");} 
    await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder('Search Amazon.in').fill('shoes');
    await page.locator('.s-suggestion.s-suggestion-ellipsis-direction').first().waitFor();
    let allopt=await page.locator('.s-suggestion.s-suggestion-ellipsis-direction').allTextContents()
    console.log(allopt);
    let count=1
    for(let data of allopt){
        let i=allopt.indexOf(data)
        sheet.getRow(i+1).getCell(1).value=data;
        count++;}
    await book.xlsx.writeFile(filePath);
})

