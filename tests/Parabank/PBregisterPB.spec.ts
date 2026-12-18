import { test, expect } from '@playwright/test';

test('PB-REGISTER', async ({ page }) => {

  //P1: Abrir URL
  await page.goto('https://parabank.parasoft.com/parabank/index.htm', 
    {waitUntil: "domcontentloaded",
      timeout: 40*1000,
      
    } );

  //P2: Clic en Log In
  await page.getByRole('link', { name: 'Register' }).click();
  

//P3: toHaveTitle() : el título de una pestaña
  await expect (page).toHaveTitle("ParaBank | Register for Free Online Account Access");

 const usuario = `teste${Date.now()}`;
   await page.locator('#customer\\.firstName').fill('Rosa');
    await page.locator('#customer\\.lastName').fill('Martinez');
  await page.locator('#customer\\.address\\.street').fill('Rosa@outlook.com');
  await page.locator('#customer\\.address\\.city').fill('Lima');
  await page.locator('#customer\\.address\\.state').fill('15018');
  await page.locator('#customer\\.address\\.zipCode').fill('51312');
  await page.locator('#customer\\.phoneNumber').fill('965678954');
  await page.locator('#customer\\.ssn').fill('3245675434');
 await page.locator('input[name="customer.username"]').fill(usuario);
  await page.locator('#customer\\.password').fill('teste87');
  await page.locator('#repeatedPassword').fill('teste87');

  //P4: Presionar el boton Registrar
  await page.getByRole('button', { name: 'Register' }).click();
  

// 	toContainText: Valida el mensaje dentro de un elemento
const rightPanel = page.locator('#rightPanel');
await expect(rightPanel).toContainText(`Welcome ${usuario}`);
await expect (rightPanel).toContainText('Your account was created successfully. You are now logged in.');

  //capturar pantalla maximizada actual 
await page.screenshot({path:'screenshots/PBregister.png', fullPage:  true});

});