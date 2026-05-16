const {test, expect} = require('@playwright/test');

test('Home page', async ({page}) => {

await page.goto('https://www.amazon.in/')


const pageurl= await page.url();

await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
await expect(page).toHaveURL('https://www.amazon.in/');
const pagetitle = await page.title();
console.log('page title is', pagetitle);
console.log('page url is', pageurl);


}) 
