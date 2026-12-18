import { test, expect } from '@playwright/test';

test('PB-OPENNEW', async ({ page }) => {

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
  await page.getByRole('link', { name: 'Open New Account' }).click();
  await expect(page).toHaveTitle("ParaBank | Open Account");

  //P5: toContainText: Validar texto en #rightPanel
  const rightPanel = page.locator('#rightPanel');
  await expect(rightPanel).toContainText('Open New Account');
  await expect(rightPanel).toContainText('What type of Account would you like to open?');
  await expect(rightPanel).toContainText(/A minimum of \d+[.,]\d{2}\s*\$ must be deposited into this account at time of opening\. Please choose an existing account to transfer funds into the new account\./);

  //P6: Seleccionar tipo de cuenta y cuenta de Origen disponible
  await page.locator('#type').selectOption('CHECKING');
  const fromAccountSelect = page.locator('#fromAccountId');
  const firstAccountValue = await fromAccountSelect.locator('option').first().getAttribute('value');
  if (firstAccountValue) {
    await fromAccountSelect.selectOption(firstAccountValue);
  }


  //P7: Enviar formulario y validar título
  await page.getByRole('button', { name: 'Open New Account' }).click();
  await expect(page).toHaveTitle('ParaBank | Open Account');

  //P8: Validar información de cuenta abierta
  await expect(rightPanel).toContainText('Account Opened!');
  await expect(rightPanel).toContainText('Congratulations, your account is now open.');
  await expect(rightPanel).toContainText('Your new account number:');

  //P9: Abrir el enlace de la nueva cuenta y validar título de pestaña
  const newAccountLink = page.locator('#newAccountId');
  await expect(newAccountLink).toBeVisible();
  const newAccountId = (await newAccountLink.innerText()).trim();
  await newAccountLink.click();
  await expect(page).toHaveTitle('ParaBank | Account Activity');


  //P10: Validar detalles de la cuenta creada
  await expect(rightPanel).toContainText('Account Details');
  await expect(rightPanel).toContainText(new RegExp(`Account Number:\\s*${newAccountId}`));
  await expect(rightPanel).toContainText(/Account Type:\s*CHECKING/);
  await expect(rightPanel).toContainText(/Balance:\s*\$?\d+[.,]\d{2}/);
  await expect(rightPanel).toContainText(/Available:\s*\$?\d+[.,]\d{2}/);
  await expect(rightPanel).toContainText('Account Activity');


  //P11: Seleccionar Activity 
  await expect(rightPanel).toContainText('Activity Period:');
  await page.locator('#month').selectOption('All');
  await expect(rightPanel).toContainText('Type:');
  await page.locator('#transactionType').selectOption('All');
  await page.getByRole('button', { name: 'Go' }).click();
   await page.getByRole('link', { name: 'Funds Transfer Received' }).click();

    //P12: Validar Transaction Details
      await expect(rightPanel).toContainText('Transaction Details');
   await expect(rightPanel).toContainText(/Transaction ID:\s*\d+/);
await expect(rightPanel).toContainText(/Date:\s*\d{2}[-/]\d{2}[-/]\d{4}/);
await expect(rightPanel).toContainText(/Description:\s*.+/);
await expect(rightPanel).toContainText(/Type:\s*(Credit|Debit)/i);
await expect(rightPanel).toContainText(/Amount:\s*\$?\d+[.,]\d{2}\s*\$?/);

  //capturar pantalla maximizada actual 
await page.screenshot({path:'screenshots/PBOpenNew.png', fullPage:  true});


});