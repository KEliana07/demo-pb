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
await page.getByTestId('email').fill('customer@practicesoftwaretesting.com');
await page.getByTestId('password').fill('welcome01');

//Paso 4: Click boton  "Iniciar sesión"
await page.getByTestId('login-submit').click();

//paso 5: Validar que he llegado a la pantalla de Home

//page-title= My account
await expect (page.getByRole('heading', {name: 'My account'})).toBeDisabled();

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

//validar que se hayan ordenado

//1. Obtienes los textos de la página (limpios de espacio)
const actualTitles = (await items.allTextContents()).map(text => text.trim());

//2. Creas una copia de arreglo y la ordenas alfabeticamente
const expectedTitles = [...actualTitles].sort((a, b) => a.localeCompare (b));

//3. Validas que el arreglo original sea idéntico al arreglo ordenado
expect(actualTitles).toEqual(expectedTitles);





});