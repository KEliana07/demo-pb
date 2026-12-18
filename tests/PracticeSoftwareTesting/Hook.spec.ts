import {test, expect} from "@playwright/test"

//Paso 1: Abrir la URL
test.beforeEach("TC-COMPRA-00 - Login", async({page}) =>{

    
await page.goto("https://practicesoftwaretesting.com/", 
    {
        waitUntil: "domcontentloaded",
    timeout: 60 * 1000,
    }
);

// Paso 1: Abrir la URL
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

});

test.afterEach("TC-COMPRA-00 - Login", async({page}) =>{

//Logout    

});


test("TC-COMPRA-01 - CARRITO DE COMPRA", async({page}) =>{

    

//paso 6: Click en boton Inicio
await page.getByTestId('nav-home').click();

//paso 7: Ingresar producto Hammer
await page.getByTestId('search-query').fill('Hammer');

//paso 8: Click boton Buscar
await page.getByTestId('search-submit').click();

//9. Seleccionar uno de los productos de manera aleatoria
//9.1. Obtengo todo el contenedor de tarjetas una vez que el data-test="search_completed"
const tarjetas = page.locator('[data-test="search_completed"] a.card');
await expect(tarjetas.first()).not.toHaveText('');

//9.2 Contar cuantas tarjetas hay disponibles en la página
const cantidadTarjetas = await tarjetas.count();
if (cantidadTarjetas > 0){
    //9.3 Generar un índice aleatorio entre 0 y el total de tarjetas (menos 1)
    const randomIndex = Math.floor(Math.random()* cantidadTarjetas); 

    //9.4 Hacer click en la tarjeta seleccionada al azar
    await tarjetas.nth(randomIndex).click();

} else {
    throw new Error('No se encontraron tarjetas de productos');
}

//10. Añadirlo
await page.getByTestId('add-to-cart').click();

//11. validar mensaje "Producto añadido al carrito"
const toast = page.getByRole ('alert');
await expect(toast).toContainText('Product added to shopping cart');

    //clic en Inicio para añadir nuevo producto
    await page.getByTestId("nav-home").click();

//buscar producto "Measure"
    await page.getByTestId("search-query").fill("Measure");

    //clic en buscar
    await page.getByTestId("search-submit").click();

    //Seleccionar uno de los productos de manera aleatoria

    // 1. Obtengo todo el contenedor de tarjetas una vez que el data-test="search_completed"
    const tarjetas2 = page.locator('[data-test="search_completed"] a.card');

    await expect(tarjetas2.first()).not.toHaveText('');
    // 2. Contar cuántas tarjetas hay disponibles en la página
    const cantidadTarjetas2 = await tarjetas2.count();

    if (cantidadTarjetas2 > 0) {
        // 3. Generar un índice aleatorio entre 0 y el total de tarjetas (menos 1)
        const randomIndex = Math.floor(Math.random() * cantidadTarjetas2);
        
        // 4. Hacer clic en la tarjeta seleccionada al azar
        await tarjetas2.nth(randomIndex).click();
    } 
    else {
        throw new Error('No se encontraron tarjetas de productos.');
    }

    // Añadir al carrito

    await page.getByTestId("add-to-cart").click();

    // Verifica que se muestre mensaje de agregado
    const toast2 = page.getByRole('alert', { name: 'Product added to shopping cart' });
    await expect(toast2).toBeVisible();

    // clic en Inicio para añadir nuevo producto
    await page.getByTestId("nav-home").click();
    
    // clic en Carrito de Compras
    await page.getByTestId("nav-cart").click();



});

test("TC-COMPRA-02 - CARRITO DE COMPRA", async({page}) =>{

    

//paso 6: Click en boton Inicio
await page.getByTestId('nav-home').click();

//paso 7: Ingresar producto Hammer
await page.getByTestId('search-query').fill('Hammer');

//paso 8: Click boton Buscar
await page.getByTestId('search-submit').click();

//9. Seleccionar uno de los productos de manera aleatoria
//9.1. Obtengo todo el contenedor de tarjetas una vez que el data-test="search_completed"
const tarjetas = page.locator('[data-test="search_completed"] a.card');
await expect(tarjetas.first()).not.toHaveText('');

//9.2 Contar cuantas tarjetas hay disponibles en la página
const cantidadTarjetas = await tarjetas.count();
if (cantidadTarjetas > 0){
    //9.3 Generar un índice aleatorio entre 0 y el total de tarjetas (menos 1)
    const randomIndex = Math.floor(Math.random()* cantidadTarjetas); 

    //9.4 Hacer click en la tarjeta seleccionada al azar
    await tarjetas.nth(randomIndex).click();

} else {
    throw new Error('No se encontraron tarjetas de productos');
}

//10. Añadirlo
await page.getByTestId('add-to-cart').click();

//11. validar mensaje "Producto añadido al carrito"
const toast = page.getByRole('alert',{name:'Product added to shopping cart' });
await expect (toast).toBeVisible();

    //clic en Inicio para añadir nuevo producto
    await page.getByTestId("nav-home").click();

//buscar producto "Measure"
    await page.getByTestId("search-query").fill("Measure");

    //clic en buscar
    await page.getByTestId("search-submit").click();

    //Seleccionar uno de los productos de manera aleatoria

    // 1. Obtengo todo el contenedor de tarjetas una vez que el data-test="search_completed"
    const tarjetas2 = page.locator('[data-test="search_completed"] a.card');

    await expect(tarjetas2.first()).not.toHaveText('');
    // 2. Contar cuántas tarjetas hay disponibles en la página
    const cantidadTarjetas2 = await tarjetas2.count();

    if (cantidadTarjetas2 > 0) {
        // 3. Generar un índice aleatorio entre 0 y el total de tarjetas (menos 1)
        const randomIndex = Math.floor(Math.random() * cantidadTarjetas2);
        
        // 4. Hacer clic en la tarjeta seleccionada al azar
        await tarjetas2.nth(randomIndex).click();
    } 
    else {
        throw new Error('No se encontraron tarjetas de productos.');
    }

    // Añadir al carrito

    await page.getByTestId("add-to-cart").click();

    // Verifica que se muestre mensaje de agregado
    const toast2 = page.getByRole('alert', { name: 'Product added to shopping cart' });
    await expect(toast2).toBeVisible();

    // clic en Inicio para añadir nuevo producto
    await page.getByTestId("nav-home").click();
    
    // clic en Carrito de Compras
    await page.getByTestId("nav-cart").click();



});