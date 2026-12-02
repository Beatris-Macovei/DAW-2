//EJERCICIO 1 (mediante notacion literal)

const libro = {
    titulo: "El camino",
    autor: "Miguel Delibes",
    pagina: 224,
    prestado: false,
    mostrarInformacion: function() {
        console.log("Titulo: " + `titulo` + " Autor: " + `autor` + " Nº paginas: " + `pagina`);
    }
};

libro.mostrarInformacion();
console.log(libro.prestado);

//EJERCICIO 2 (mediante new Object())

const ordenador = new Object();
ordenador.marca = "HP";
ordenador.modelo = "EliteDesk";
ordenador.memoriaRAM = 16;
ordenador.encendido = false;
ordenador.encender = function() {
    encendido = true;
    console.log(encendido);
}

ordenador.encender();
console.log(encendido);

//EJERCICIO 3 (mediante funcion constructora)

function Alumno(nombre, edad, ciclo) {
    this.nombre = nombre;
    this.edad = edad;
    this.ciclo = ciclo;
    this.presentarse = function() {
        console.log("Nombre: " + this.nombre + " Edad: " + this.edad + " Ciclo: " + this.ciclo);
    }
}

const persona = new Alumno("Bea", 19, "DAW");
persona.presentarse();

//EJERCICIO 4 (mediante class)

class Producto {
    constructor(nombre, precio, cantidad){
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    mostrarProducto() {
        console.log(this.nombre + " " + this.precio + "€ " + this.cantidad + " disponibles");
    }

    calcularValorAlmacen() {
        let resultado = this.precio * this.cantidad;
        console.log("Valor almacen: " + resultado);
    }
}

const compra = new Producto("Pasta", 3, 104);
compra.mostrarProducto();
compra.calcularValorAlmacen();

//EJERCICIO 5 (mediante Objecto.create())

const Vehiculo = {
    tipo: "vehículo",
    describir: function() {
        return this.tipo;
    }
};

const coche = Object.create(Vehiculo);
coche.tipo = "coche";
coche.marca = "Seat";
coche.describir();
console.log("Marca: " + coche.marca);
console.log(Object.getPrototypeOf(coche) === Vehiculo);

//EJERCICIO 6 (mediante fabricacion)

function crearPelicula(titulo, director, duracion){
    return {
        titulo: titulo,
        director: director,
        duracion: duracion,

        mostrarFicha: function() {
            console.log(this.titulo + this.director + this.duracion + " min");
        }
    }
}

const film = new crearPelicula("Fantasma" + "C.H" + 4);
film.mostrarFicha();


//REPASO

/*
Creación mediante notación literal
Creación mediante new Object()
Creación mediante una función constructora
Creación mediante class
Creación mediante Object.create()
Creación mediante una función fábrica
*/

const videojuego = {
    titulo: "ww",
    genero: "ss",
    horasJugadas: 140,

    mostrarDatos: function() {
        console.log("Titulo: " + this.titulo + " Genero: " + this.genero + " Tiempo: " + this.horasJugadas + " horas");
    }
};

videojuego.mostrarDatos();

const videojuego2 = new Object();
    videojuego2.titulo = "ww";
    videojuego2.genero = "ss";
    videojuego2.horasJugadas = 140;

    videojuego2.mostrarDatos = function() {
        console.log("Titulo: " + this.titulo + " Genero: " + this.genero + " Tiempo: " + this.horasJugadas + " horas");
    }

videojuego2.mostrarDatos();

function videojuego3(titulo, genero, horasJugadas){
    this.titulo = titulo;
    this.genero =  genero;
    this.horasJugadas =  horasJugadas;

    this.mostrarDatos = function() {
        console.log("Titulo: " + this.titulo + " Genero: " + this.genero + " Tiempo: " + this.horasJugadas + " horas");
    }
}

const jueguito = new videojuego3("ww", "ss", 140);
jueguito.mostrarDatos();

class videojuego4 {
    constructor(titulo, genero, horasJugadas) {
        this.titulo = titulo;
        this.genero =  genero;
        this.horasJugadas =  horasJugadas;
    }

    mostrarDatos = function() {
        console.log("Titulo: " + this.titulo + " Genero: " + this.genero + " Tiempo: " + this.horasJugadas + " horas");
    }
}

const jueguito2 = new videojuego4("ww", "ss", 140);
jueguito2.mostrarDatos();

const videojuego5 = {
    titulo: "ww",
    genero: "ss",
    horasJugadas: 140,

    mostrarDatos: function() {
        console.log("Titulo: " + this.titulo + " Genero: " + this.genero + " Tiempo: " + this.horasJugadas + " horas");
    }
}

const jueguito3 = Object.create(videojuego5);
jueguito3.mostrarDatos();

function videojuego6(titulo, genero, horasJugadas){
    return {
        titulo : titulo,
        genero :  genero,
        horasJugadas :  horasJugadas,
        
        mostrarDatos: function() {
            console.log("Titulo: " + this.titulo + " Genero: " + this.genero + " Tiempo: " + this.horasJugadas + " horas");
        }
    }
}

const TUCU = new videojuego6("ww", "ss", 140);
TUCU.mostrarDatos();

for (let elem in persona) {
 if (typeof persona[elem] === 'function') {
 console.log(elem + ' es un método');
 } else {
 console.log(elem + ' es una propiedad');
 }
} 


function persona1(nombre, edad) {
    let nombrePrivado = nombre;
    let edadPrivada = edad;

    return {
        getNombre : function(){
            return nombrePrivado;
        },
        setNombre : function(nuevoNombre) {
            nombrePrivado = nuevoNombre;
        },
        getEdad : function(){
            return edadPrivada;
        },
        setEdad : function(nuevaEdad) {
            edadPrivada = nuevaEdad;
        }
    }
}

const personita = persona1("Chiara", 22);
console.log(personita.getNombre());
personita.setNombre("Sabrina");
console.log(personita.getNombre());




/*
Creación mediante notación literal
Creación mediante new Object()
Creación mediante una función constructora
Creación mediante class
Creación mediante Object.create()
Creación mediante una función fábrica
*/

const ... () {
    mmm : mmm;
}

const ... = new Object() {
    ....mmm = mmm;
}

function ..(skdn,khdaish,iajsdi) {
    
}
class ...(){
    constructor {
        
    }
}



