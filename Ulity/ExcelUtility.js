import ExcelJS from "exceljs";

const workbook = new ExcelJS.Workbook();

export async function loadExcel(filePath) {
    await workbook.xlsx.readFile(filePath);
}

export function getRowCount(sheetName) {
    return workbook.getWorksheet(sheetName).rowCount;
}

export function getRowValues(sheetName,rowNumber)
     {
    return workbook.getWorksheet(sheetName).getRow(rowNumber).values;
}

export function getCellValue(sheetName,cell) {
    return workbook.getWorksheet(sheetName).getCell(cell).value;
}