/* =========================================================
   HAZE · SISTEMA PRINCIPAL
   Registro · Login · Perfil · Sesión
========================================================= */

"use strict";


/* =========================================================
   VARIABLES
========================================================= */

const registroModal = document.getElementById("registroModal");
const perfilModal = document.getElementById("perfilModal");

const openModalBtn = document.getElementById("openModalBtn");
const openModalBtn2 = document.getElementById("openModalBtn2");

const closeModalBtn = document.getElementById("closeModalBtn");
const closePerfilBtn = document.getElementById("closePerfilBtn");

const registroForm = document.getElementById("registroForm");
const mensajeModal = document.getElementById("mensajeModal");

const menuVisitante = document.getElementById("menuVisitante");
const menuUsuario = document.getElementById("menuUsuario");

const usuarioNombre = document.getElementById("usuarioNombre");

const perfilNombre = document.getElementById("perfilNombre");
const perfilEmail = document.getElementById("perfilEmail");

const btnConfiguracion = document.getElementById("btnConfiguracion");
const btnCerrarSesion = document.getElementById("btnCerrarSesion");


/* =========================================================
   STORAGE
========================================================= */

const STORAGE_USUARIO = "haze_usuario";
const STORAGE_SESION = "haze_sesion";


/* =========================================================
   UTILIDADES
========================================================= */

function obtenerUsuario() {

    const usuario = localStorage.getItem(STORAGE_USUARIO);

    if (!usuario) {
        return null;
    }

    try {

        return JSON.parse(usuario);

    } catch (error) {

        console.error("Error leyendo usuario:", error);

        localStorage.removeItem(STORAGE_USUARIO);

        return null;
    }
}


function guardarUsuario(usuario) {

    localStorage.setItem(
        STORAGE_USUARIO,
        JSON.stringify(usuario)
    );
}


function tieneSesion() {

    return localStorage.getItem(STORAGE_SESION) === "true";
}


function iniciarSesion() {

    localStorage.setItem(
        STORAGE_SESION,
        "true"
    );
}


function destruirSesion() {

    localStorage.removeItem(
        STORAGE_SESION
    );
}


/* =========================================================
   MODALES
========================================================= */

function abrirRegistro() {

    if (!registroModal) return;

    registroModal.classList.add("active");

    document.body.classList.add("modal-open");

    setTimeout(() => {

        const nombre = document.getElementById("nombre");

        if (nombre) {
            nombre.focus();
        }

    }, 150);
}


function cerrarRegistro() {

    if (!registroModal) return;

    registroModal.classList.remove("active");

    document.body.classList.remove("modal-open");

    limpiarMensaje();
}


function abrirPerfil() {

    const usuario = obtenerUsuario();

    if (!usuario || !tieneSesion()) {

        abrirRegistro();

        return;
    }

    actualizarPerfil();

    perfilModal.classList.add("active");

    document.body.classList.add("modal-open");
}


function cerrarPerfil() {

    if (!perfilModal) return;

    perfilModal.classList.remove("active");

    document.body.classList.remove("modal-open");
}


/* =========================================================
   MOSTRAR INICIO
========================================================= */

function mostrarInicio(event) {

    if (event) {
        event.preventDefault();
    }

    cerrarRegistro();
    cerrarPerfil();

    const inicio = document.getElementById("inicio");

    if (inicio) {

        inicio.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
}


/* =========================================================
   REGISTRO
========================================================= */

function registrarUsuario(event) {

    event.preventDefault();

    const nombreInput =
        document.getElementById("nombre");

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");


    if (!nombreInput || !emailInput || !passwordInput) {
        return;
    }


    const nombre =
        nombreInput.value.trim();

    const email =
        emailInput.value.trim().toLowerCase();

    const password =
        passwordInput.value;


    /* -----------------------------------------
       VALIDACIONES
    ----------------------------------------- */

    if (nombre.length < 2) {

        mostrarMensaje(
            "⚠️ Escribe tu nombre completo.",
            "error"
        );

        return;
    }


    if (!validarEmail(email)) {

        mostrarMensaje(
            "⚠️ Escribe un email válido.",
            "error"
        );

        return;
    }


    if (password.length < 6) {

        mostrarMensaje(
            "⚠️ La contraseña debe tener mínimo 6 caracteres.",
            "error"
        );

        return;
    }


    /* -----------------------------------------
       CREAR USUARIO
    ----------------------------------------- */

    const usuario = {

        id: generarID(),

        nombre: nombre,

        email: email,

        /*
         * IMPORTANTE:
         * Esto es solamente frontend.
         * No uses este sistema para almacenar
         * contraseñas reales en producción.
         */
        password: password,

        fechaRegistro:
            new Date().toISOString(),

        estado: "activo"

    };


    guardarUsuario(usuario);

    iniciarSesion();


    /* -----------------------------------------
       MENSAJE
    ----------------------------------------- */

    mostrarMensaje(
        "🔥 ¡Registro completado! Bienvenido a HAZE.",
        "success"
    );


    /* -----------------------------------------
       ACTUALIZAR INTERFAZ
    ----------------------------------------- */

    actualizarInterfaz();


    setTimeout(() => {

        cerrarRegistro();

        abrirPerfil();

    }, 900);
}


/* =========================================================
   VALIDAR EMAIL
========================================================= */

function validarEmail(email) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}


/* =========================================================
   GENERAR ID
========================================================= */

function generarID() {

    return (
        "HAZE-" +
        Date.now() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase()
    );
}


/* =========================================================
   MENSAJES DEL MODAL
========================================================= */

function mostrarMensaje(texto, tipo) {

    if (!mensajeModal) return;

    mensajeModal.textContent = texto;

    mensajeModal.className =
        "mensaje " + tipo;
}


function limpiarMensaje() {

    if (!mensajeModal) return;

    mensajeModal.textContent = "";

    mensajeModal.className =
        "mensaje";
}


/* =========================================================
   ACTUALIZAR MENÚ
========================================================= */

function actualizarInterfaz() {

    const usuario =
        obtenerUsuario();

    const sesion =
        tieneSesion();


    if (sesion && usuario) {

        if (menuVisitante) {
            menuVisitante.classList.add("hidden");
        }

        if (menuUsuario) {
            menuUsuario.classList.remove("hidden");
        }


        if (usuarioNombre) {

            usuarioNombre.textContent =
                "👤 " + obtenerPrimerNombre(usuario.nombre);

        }


    } else {

        if (menuVisitante) {
            menuVisitante.classList.remove("hidden");
        }

        if (menuUsuario) {
            menuUsuario.classList.add("hidden");
        }

    }
}


/* =========================================================
   PRIMER NOMBRE
========================================================= */

function obtenerPrimerNombre(nombre) {

    if (!nombre) {
        return "Usuario";
    }

    return nombre
        .trim()
        .split(/\s+/)[0];
}


/* =========================================================
   ACTUALIZAR PERFIL
========================================================= */

function actualizarPerfil() {

    const usuario =
        obtenerUsuario();

    if (!usuario) return;


    if (perfilNombre) {

        perfilNombre.textContent =
            usuario.nombre;

    }


    if (perfilEmail) {

        perfilEmail.textContent =
            usuario.email;

    }
}


/* =========================================================
   FUNCIÓN GLOBAL DEL PERFIL
========================================================= */

function mostrarPerfil(event) {

    if (event) {
        event.preventDefault();
    }

    abrirPerfil();
}


/* =========================================================
   CERRAR SESIÓN
========================================================= */

function cerrarSesion(event) {

    if (event) {
        event.preventDefault();
    }


    const confirmar =
        confirm(
            "¿Seguro que quieres cerrar tu sesión?"
        );


    if (!confirmar) {
        return;
    }


    destruirSesion();

    cerrarPerfil();

    actualizarInterfaz();

    mostrarInicio();


    console.log("HAZE: sesión cerrada.");
}


/* =========================================================
   CONFIGURACIÓN
========================================================= */

function abrirConfiguracion() {

    const usuario =
        obtenerUsuario();

    if (!usuario) {
        return;
    }


    const nuevoNombre =
        prompt(
            "Cambiar nombre:",
            usuario.nombre
        );


    if (
        nuevoNombre === null ||
        nuevoNombre.trim() === ""
    ) {
        return;
    }


    usuario.nombre =
        nuevoNombre.trim();


    guardarUsuario(usuario);

    actualizarInterfaz();

    actualizarPerfil();


    alert(
        "✅ Nombre actualizado correctamente."
    );
}


/* =========================================================
   EVENTOS
========================================================= */


/* Abrir registro */

if (openModalBtn) {

    openModalBtn.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            abrirRegistro();

        }
    );

}


if (openModalBtn2) {

    openModalBtn2.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            abrirRegistro();

        }
    );

}


/* Cerrar registro */

if (closeModalBtn) {

    closeModalBtn.addEventListener(
        "click",
        cerrarRegistro
    );

}


/* Cerrar perfil */

if (closePerfilBtn) {

    closePerfilBtn.addEventListener(
        "click",
        cerrarPerfil
    );

}


/* Formulario */

if (registroForm) {

    registroForm.addEventListener(
        "submit",
        registrarUsuario
    );

}


/* Configuración */

if (btnConfiguracion) {

    btnConfiguracion.addEventListener(
        "click",
        abrirConfiguracion
    );

}


/* Cerrar sesión */

if (btnCerrarSesion) {

    btnCerrarSesion.addEventListener(
        "click",
        cerrarSesion
    );

}


/* =========================================================
   CERRAR MODALES HACIENDO CLICK AFUERA
========================================================= */

window.addEventListener(
    "click",
    function(event) {

        if (
            event.target === registroModal
        ) {

            cerrarRegistro();

        }


        if (
            event.target === perfilModal
        ) {

            cerrarPerfil();

        }

    }
);


/* =========================================================
   TECLA ESC
========================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            cerrarRegistro();

            cerrarPerfil();

        }

    }
);


/* =========================================================
   INICIALIZACIÓN
========================================================= */

function iniciarHAZE() {

    console.log(
        "🔥 HAZE iniciado correctamente."
    );


    actualizarInterfaz();


    const usuario =
        obtenerUsuario();


    if (
        usuario &&
        tieneSesion()
    ) {

        console.log(
            "👤 Sesión activa:",
            usuario.nombre
        );

    } else {

        console.log(
            "👋 Visitante"
        );

    }
}


/* =========================================================
   ARRANCAR
========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        iniciarHAZE
    );

} else {

    iniciarHAZE();

}