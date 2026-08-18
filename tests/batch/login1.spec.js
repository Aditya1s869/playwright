import { test } from "@playwright/test";

import { loadExcel,getCellValue,getRowCount,getRowValues } from "../../Ulity/ExcelUtility";
import Loginpage from "../../Page_Object_Model/Loginpage.js";

test("Login Excel",async({ page })=>{

    await loadExcel("C:/Users/DELL/OneDrive/Desktop/playwright (1)/TestData/data.xlsx");

    const rowCount = getRowCount("Sheet1");

    const loginPage = new LoginPage(page);

    for (let row = 2; row <=rowCount; row++) {

        const data = getRowValues("Sheet1", row);

        console.log("Excel Row:", data);

        const username = String(data[1]);
        const password = String(data[2]);

        console.log("Username:", username);
        console.log("Password:", password);

        await page.goto(
            "https://practicetestautomation.com/practice-test-login/"
        );

        await loginPage.login(username, password);
    }
});