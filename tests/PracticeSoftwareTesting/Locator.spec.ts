import {test, expect} from "@playwright/test"
//import { assert } from "node:console";
//import { text } from "node:stream/consumers";

//Paso 1: Abrir la URL
test("TC01 - Login Happy Path", async({page}) =>{

    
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

//Usando getByRole para seleccionar un boton mediante su nombre
await page.getByRole('button', {name: 'login'});

//paso 5: Validar que he llegado a la pantalla de Home
//page-title= My account
await expect (page.getByRole('heading', {name: 'My account'})).toBeDisabled();

//usando getByRole para validar un texto de página
//await expect (page.getByRole('heading', {name: 'Mi cuenta'})).toBeVisible();

//paso 6: Click en boton Inicio
//await page.getByTestId('nav-home').click();




});