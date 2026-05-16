import {test,expect} from '@playwright/test'

test ('multiplelocator' ,async ({page})=>{

await page.goto('https://www.demoblaze.com/');

await page.waitForSelector("//div[@id='tbodyid']//h4/a");
const products = await page.$$("//div[@id='tbodyid']//h4/a");

for( const product of products){

    const prodcutname = await product.textContent();
console.log('product name is', prodcutname);

    }

}

)

