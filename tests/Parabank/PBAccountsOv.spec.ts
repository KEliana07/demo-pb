import { test, expect } from '@playwright/test';

test('PB-ACCOUNTSOV', async ({ page }) => {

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
  await page.getByRole('link', { name: 'Accounts Overview' }).click();
  await expect(page).toHaveTitle("ParaBank | Accounts Overview");

  //P5: toContainText: Validar texto en #rightPanel
  const rightPanel = page.locator('#rightPanel');
  await expect(rightPanel).toContainText('Accounts Overview');
await expect(rightPanel).toContainText(/Account/);
await expect(rightPanel).toContainText(/Balance\*?/);
await expect(rightPanel).toContainText(/Available Amount/);

const row13344 = rightPanel.getByRole('row', { name: /13344/ });
await expect(row13344).toContainText('-$188.26');
await expect(row13344).toContainText('	$0.00');

// Validar cuenta con saldo negativo
const row31548 = rightPanel.getByRole('row', { name: /31548/ });
await expect(row31548).toContainText('$77.00');
await expect(row31548).toContainText('$77.00');

// Validar total y nota al pie
await expect(rightPanel).toContainText(/Total\s*\$?31024[.,]53/);
await expect(rightPanel).toContainText(/\*?Balance includes deposits that may be subject to holds\.?/);


await page.pdf({
    path:'screenshots/PBAccountsOv.pdf',
    format:'A4',
    printBackground: true, //Incluye fondos y colores CSS
    landscape: true, // <--Configura la orientación a horizontal (Landscape)
    margin: {
        top: '20mm',
        bottom:'20mm',
        left:'15mm',
        right:'15mm',
    },
    displayHeaderFooter: true,
    headerTemplate: '<span style="font-size:10px; margin-left: 20px;">Documento generado con - Playwright - Testing con Pablo Herrera</span>',
    footerTemplate: '<span style="font-size:10px; margin-left: 20px;">Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>'
});
});