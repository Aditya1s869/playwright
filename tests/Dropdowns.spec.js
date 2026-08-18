import {test} from '@playwright/test'
import { log } from 'node:console';

//single select dropdowns approach
test("single select dropsown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
    await page.locator("#select3").selectOption({value:'India'});    //by value
    await page.locator("#select5").selectOption({index:5});          //by index
    await page.locator("#select5").selectOption({label:'India'});    //label is nothing but your visible text
    await page.locator('#select5').selectOption('porbander')         //here directly just pass visible text
    await page.waitForTimeout(3000);
})

//multiselect dropdowns
test("Multiselect dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");
    await page.locator("#select-multiple-native").selectOption([{value:'Pierced Owl Rose Gold Plated Stainless Steel Double'},{index:1},{label:'Silicon Power 256GB ...'}]);
    await page.locator("//button[text()='Add']").click();
    await page.waitForTimeout(5000);
})

//custom dropdown handling using first,nth and last methods
test("custom dropdown 1st approach",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator('#twotabsearchtextbox').fill('shoes');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000)
    await page.locator("//span[@id='a-autoid-0-announce']").click({force:true});
    await page.waitForTimeout(3000)
    await page.locator("//a[@class='a-dropdown-link']").last().click();
    await page.waitForTimeout(3000)
})

//cuistom dropdown handling using all method and loop
test("custom dropdown 2nd approach",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator('#twotabsearchtextbox').fill('shoes');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000)
    await page.locator("//span[@id='a-autoid-0-announce']").click({force:true});
    await page.waitForTimeout(3000)
    let options=await page.locator("//a[@class='a-dropdown-link']").all();
    console.log(options);
    for(let option of options){
        const text=await option.textContent();
        if(text.includes("Best "))
        {
            await option.click();
        }
    }
     await page.waitForTimeout(3000)
})

//custom droptdown third approach using backtick and variables
test("custom dropdown 3rd approach", async ({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator('#twotabsear chtextbox').fill('shoes');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000)
    await page.locator("//span[@id='a-autoid-0-announce']").click({force:true});
    await page.waitForTimeout(3000)
    const text='Newest Arrivals'
    await page.locator(`//a[text()='${text}']`).click();
    await page.waitForTimeout(3000)
})

//AutoSuggestive dropdown approach 1 by using all method and loops
test("Auto suggest",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator('#twotabsearchtextbox').fill('jeans');
    await page.waitForSelector("(//div[@class='s-suggestion s-suggestion-ellipsis-direction'])[1]");
    let options=await page.locator("//div[@class='s-suggestion s-suggestion-ellipsis-direction']").all();
    for(const option of options){
           let text=await option.textContent();
           console.log(text);
    if(text.includes(" for man")){
            await option.click();
            break;
        }
    }
       await page.waitForTimeout(3000);
})



