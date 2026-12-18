import {test, expect} from "@playwright/test"


//Paso 1: Abrir la URL
test("TC-INI-01 - ORDENAR-ALFABET", async({page}) =>{

    
await page.goto("https://practicesoftwaretesting.com/", 
    {
        waitUntil: "domcontentloaded",
    timeout: 60000
    }
);

// Validar que el titulo corresponde a la página abierto
await expect (page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");

//Paso 2: Click en "Iniciar sesión"
await page.getByTestId('nav-sign-in').click();

//paso 3: Llenar usuario y contraseña
await page.getByTestId('email').fill('customer2@practicesoftwaretesting.com');
await page.getByTestId('password').fill('welcome01');

//Paso 4: Click boton  "Iniciar sesión"
await page.getByTestId('login-submit').click();

//paso 5: Validar que he llegado a la pantalla de Home

//page-title= My account
await expect (page.getByRole('heading', {name: 'My account'})).toBeVisible();


//paso 6: Click en boton Inicio
await page.getByTestId('nav-home').click();

//Obtener la lista al dar click en inicio
const itemsAntes = page.getByTestId("product-name");
await expect(itemsAntes.first()).not.toHaveText('');
const primerTextoInicial = await itemsAntes.first().innerText();
console.log(primerTextoInicial);

//paso 7: Ordenar ranzo de: A-Z
await page.getByTestId('sort').selectOption({value: 'name,asc'});

//Validar 
const items = page.getByTestId("product-name");
await expect(items.first()).not.toHaveText(primerTextoInicial);
const nombreProductos = await items.allTextContents();
console.log (nombreProductos);

//capturar pantalla actual
await page.screenshot({path:'screenshots/sin-ordenar.png'});

//capturar pantalla maximizada actual 
await page.screenshot({path:'screenshots/sin-ordenar-maxim.png', fullPage:  true});

//ocultar elementos sensibles en color rosado
const elementosensible = page.getByTestId('nav-menu');
await page.screenshot ({path:'screenshots/sin-ordenar-maxim-oculto.png', fullPage: true, mask: [elementosensible]});

//Generación del documento PDF con opciones de formato
await page.pdf({
    path:'screenshots/pantalla-inicial.pdf',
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



//validar que se hayan ordenado
//1. Obtienes los textos de la página (limpios de espacio)
const actualTitles = (await items.allTextContents()).map(text => text.trim());

//2. Creas una copia de arreglo y la ordenas alfabeticamente
const expectedTitles = [...actualTitles].sort((a, b) => a.localeCompare (b));

//3. Validas que el arreglo original sea idéntico al arreglo ordenado
expect(actualTitles).toEqual(expectedTitles);




});