import {test} from "@playwright/test"
import excel from "excelJs"
test("read single data from excel",async({page})=>{
        let book = new excel.Workbook();
        await book.xlsx.readFile("C:/Users/KITTY/OneDrive/Desktop/playwright/TestData/testdata.xlsx")
        let sheet=await book.getWorksheet("Sheet1")
        let data=await sheet.getRow(1).getCell(1).toString();
        console.log(typeof(data));
        console.log(data);
     })
test.only("read multiple data from excel",async({page})=>{
    let book= new excel.Workbook();
    await book.xlsx.readFile("C:/Users/KITTY/OneDrive/Desktop/playwright/TestData/testdata.xlsx");
    let sheet=await book.getWorksheet("Sheet1");

    for(let row=1; row<=sheet.actualRowCount; row++){
        for(let c=1; c<=sheet.actualColumnCount; c++){
           let data=await sheet.getRow(row).getCell(c).toString()
           console.log(data);
           
        }
    }
    
    //49.249.28.218:8081/   ip Adress to practice the test data

})