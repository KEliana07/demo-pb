import { test, expect } from '@playwright/test';

test('PB-TRANSFERFUNDS', async ({ page }) => {

  //P1: Abrir URL y validar título inicial
  await page.goto('https://parabank.parasoft.com/parabank/index.htm',
    {
      waitUntil: "domcontentloaded",
      timeout: 60000

    });
  await expect(page).toHaveTitle("ParaBank | Welcome | Online Banking");

  //P2: Ingresar Usuario/Contraseña y hacer clic en el login
  await page.locator('input[name="username"]').fill('teste87');
  await page.locator('input[name="password"]').fill('teste87');
  await page.getByRole('button', { name: 'Log In' }).click();


  //P3: toHaveTitle() : validar el título tras iniciar sesión
  await expect(page).toHaveTitle("ParaBank | Accounts Overview");

  //P4: Navegar a Open new Account y validar título
  await page.getByRole('link', { name: 'Transfer Funds' }).click();
  await expect(page).toHaveTitle("ParaBank | Transfer Funds");


  //P5: toContainText: Validar texto en #rightPanel
  const rightPanel = page.locator('#rightPanel');
  await expect(rightPanel).toContainText('Transfer Funds');
await expect(rightPanel).toContainText(/Amount:/);
await expect(rightPanel).toContainText(/$/);
await page.locator('#amount').fill('3');
await expect(rightPanel).toContainText(/From account #/);
  await page.locator('#fromAccountId').selectOption('45201');
await expect(rightPanel).toContainText(/to account #/);
 await page.locator('#toAccountId').selectOption('45201');
await page.getByRole('button', { name: 'Transfer' }).click();
  
//Validar transferencia
  await expect(page).toHaveTitle("ParaBank | Transfer Funds");
  await expect(rightPanel).toContainText('Transfer Complete!');
  await expect(rightPanel).toContainText(/\$\d+(\.\d{2})? has been transferred from account #\d+ to account #\d+\./);
  await expect(rightPanel).toContainText(' See Account Activity for more details.');

  //capturar pantalla maximizada actual 
await page.screenshot({path:'screenshots/PBTransferFunds.png', fullPage:  true});

});