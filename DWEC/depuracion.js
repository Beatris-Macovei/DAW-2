/*class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    cumplirAnios() {
        this.edad++;
    }
}

const persona = new Persona("Juan", 30);
console.log(persona.edad);
persona.cumplirAnios();
console.log(persona.edad);
console.log(persona);

let a = 3;
let res = a * 4;

console.log(a + " - " + res);

function doble (n){
    return n * n;
};

const datos = [12, 3, 4, 6];
let bum = 0;

for (let i = 0 ; i < datos.length; i++){
    debugger;
    bum = bum + doble(datos[i]);
}

console.log(bum);*/

/**
* Representa un producto de una tienda.
*/
class Producto {
/**
* Crea un producto.
* @param {string} nombre - Nombre del producto.
* @param {number} precio - Precio sin IVA.
*/
constructor(nombre, precio) {
/** @type {string} */
this.nombre = nombre;
/** @type {number} */
this.precio = precio;
}
/**
* Calcula el precio del producto con IVA.
* @param {number} iva - Porcentaje de IVA.
* @returns {number} Precio final con IVA.
*/
calcularPrecio(iva) {
return this.precio * (1 + iva / 100);
}
/**
* Muestra la información del producto.
*/
mostrarInformacion() {
console.log(this.nombre + ": " + this.precio + " €");
}
}
const producto = new Producto("Teclado", 50);
producto.mostrarInformacion(); // Teclado: 50 €
console.log(producto.calcularPrecio(21)); // 60.5

