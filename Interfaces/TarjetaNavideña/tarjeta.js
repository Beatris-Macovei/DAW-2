const botonAbrir = document.getElementById("boton-abrir");
const botonCerrar = document.getElementById("boton-cerrar");
const tapa = document.getElementById("tapa");
const tarjeta = document.querySelector(".tarjeta");

const textoPrincipal = document.getElementById("texto-principal");
const textoFirma = document.getElementById("texto-firma");
const botonesModo = document.querySelectorAll("[data-modo]");

let timerExpandir = null;
let timerMostrarTarjeta = null;
let timerOcultarTapa = null;

const mensajes = {
    general: {
        texto: "De parte del IES Enrique Tierno Galván os deseamos unas felices fiestas y un próspero 2027.",
        firma: "Alumnado, profesorado y personal del centro, gracias por un año compartido."
    },
    clase: {
        texto: "¡Felices fiestas a toda la clase! Que en 2027 salgan todos los proyectos, los deploys y los objetivos sin errores.",
        firma: "Compañeros/as de ciclo · IES Enrique Tierno Galván"
    },
    docentes: {
        texto: "Muchas gracias por guiarnos y acompañarnos este curso. Os deseamos unas fiestas tranquilas y un gran 2027.",
        firma: "El alumnado del IES Enrique Tierno Galván"
    }
};

function limpiarTimers() {
    clearTimeout(timerExpandir);
    clearTimeout(timerMostrarTarjeta);
    clearTimeout(timerOcultarTapa);
}

function abrirPostal() {
    limpiarTimers();
    tapa.classList.remove("abierto", "expandiendo", "abriendo");

    void tapa.offsetWidth;
    tapa.classList.add("abriendo");

    timerExpandir = setTimeout(function () {
        tapa.classList.add("expandiendo");
    }, 3800);

    // Mostramos la tarjeta principal
    timerMostrarTarjeta = setTimeout(function () {
        if (tarjeta) {
            tarjeta.classList.add("visible");
        }
    }, 4150);

    // Ocultamos la tapa al terminar la transición
    timerOcultarTapa = setTimeout(function () {
        tapa.classList.add("abierto");
    }, 4850);
}

function cerrarPostal() {
    limpiarTimers();
    if (tarjeta) {
        tarjeta.classList.remove("visible");
    }
    tapa.classList.remove("abierto", "expandiendo", "abriendo");
}

botonAbrir.addEventListener("click", abrirPostal);

if (botonCerrar) {
    botonCerrar.addEventListener("click", cerrarPostal);
}

botonesModo.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const modo = btn.getAttribute("data-modo");
        const datos = mensajes[modo];
        if (!datos) return;

        textoPrincipal.textContent = datos.texto;
        textoFirma.textContent = datos.firma;

        botonesModo.forEach(function (b) {
            b.classList.remove("active", "btn-dorado");
            b.classList.add("btn-outline-dorado");
        });

        btn.classList.remove("btn-outline-dorado");
        btn.classList.add("active", "btn-dorado");
    });
});