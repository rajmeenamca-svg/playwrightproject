//const {test, expect}= require('@playwright/test');

import {test, expect} from '@playwright/test'
test('locator' , async ({page})=>{
    await page.goto('https://www.demoblaze.com/');

    await page.click('id=login2');

    await page.locator('#loginusername').fill('rajkumarmeena');
    await page.locator("//input[@id='loginpassword']").fill('meena');
    await page.click("button[onclick='logIn()']");

    const logout1=page.locator('#logout2');
    
    await expect(logout).toBeVisible();



})