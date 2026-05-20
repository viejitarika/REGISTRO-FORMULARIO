// =====================================================
// ARREGLO GLOBAL DE AFICIONES
// =====================================================
const arrayAficiones = [];

// =====================================================
// FUNCIONES DE AFICIONES
// =====================================================

function agregarAficion() {
    const input = document.getElementById("hobby");
    const hobby = input.value.trim();

    if (hobby === "") return;

    // Evitar duplicados
    let yaExiste = false;
    for (let i = 0; i < arrayAficiones.length; i++) {
        if (arrayAficiones[i].toLowerCase() === hobby.toLowerCase()) {
            yaExiste = true;
            break;
        }
    }

    if (!yaExiste) {
        arrayAficiones.push(hobby);
        actualizarListaAficiones();
        // Limpiar error si ya hay 2 o más
        if (arrayAficiones.length >= 2) {
            document.getElementById("hobby-msg").innerText = "";
        }
    }

    input.value = "";
}

function eliminarAficion(indice) {
    arrayAficiones.splice(indice, 1);
    actualizarListaAficiones();
}

function actualizarListaAficiones() {
    const ul = document.getElementById("hobby-list");
    ul.innerHTML = "";

    for (let i = 0; i < arrayAficiones.length; i++) {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerText = arrayAficiones[i];

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-outline-danger";
        btn.innerText = "×";
        btn.setAttribute("data-indice", i);
        btn.onclick = function () {
            eliminarAficion(Number(this.getAttribute("data-indice")));
        };

        li.appendChild(btn);
        ul.appendChild(li);
    }
}

// Agregar con Enter en el input de afición
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("hobby").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            agregarAficion();
        }
    });
});

// =====================================================
// FUNCIONES AUXILIARES (sin REGEX)
// =====================================================

function esLetra(c) {
    const letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return letras.indexOf(c) !== -1;
}

function esDigito(c) {
    return c >= "0" && c <= "9";
}

function soloLetrasYDigitosSinAcento(texto) {
    const permitidos = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    for (let i = 0; i < texto.length; i++) {
        if (permitidos.indexOf(texto[i]) === -1) return false;
    }
    return true;
}

function contieneTexto(contenedor, buscar) {
    const c = contenedor.toLowerCase();
    const b = buscar.toLowerCase();
    if (b.length === 0) return false;
    for (let i = 0; i <= c.length - b.length; i++) {
        let coincide = true;
        for (let j = 0; j < b.length; j++) {
            if (c[i + j] !== b[j]) { coincide = false; break; }
        }
        if (coincide) return true;
    }
    return false;
}

function mostrarError(idMsg, mensaje) {
    document.getElementById(idMsg).innerText = mensaje;
}

// =====================================================
// FUNCIONES DE VALIDACIÓN
// =====================================================

function validarUsername() {
    const input = document.getElementById("username");
    const username = input.value.trim();

    if (username === "") {
        mostrarError("username-msg", "El nombre de usuario es obligatorio.");
        return false;
    }
    if (username.length < 5 || username.length > 10) {
        mostrarError("username-msg", "Debe tener entre 5 y 10 caracteres.");
        return false;
    }
    if (!esLetra(username[0])) {
        mostrarError("username-msg", "Debe comenzar con una letra.");
        return false;
    }
    if (!soloLetrasYDigitosSinAcento(username)) {
        mostrarError("username-msg", "No puede tener símbolos ni letras acentuadas.");
        return false;
    }
    // Dígitos solo al final
    let encontroDigito = false;
    for (let i = 0; i < username.length; i++) {
        if (esDigito(username[i])) {
            encontroDigito = true;
        } else if (encontroDigito) {
            mostrarError("username-msg", "Los números solo pueden ir al final.");
            return false;
        }
    }

    mostrarError("username-msg", "");
    return true;
}

function validarPassword() {
    const username = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value;

    if (pass === "") {
        mostrarError("password-msg", "La contraseña es obligatoria.");
        return false;
    }
    if (pass.length < 3 || pass.length > 6) {
        mostrarError("password-msg", "Debe tener entre 3 y 6 caracteres.");
        return false;
    }

    let tieneLetra = false;
    let tieneDigito = false;
    for (let i = 0; i < pass.length; i++) {
        if (esLetra(pass[i]))  tieneLetra  = true;
        if (esDigito(pass[i])) tieneDigito = true;
    }

    if (!tieneLetra) {
        mostrarError("password-msg", "Debe contener al menos una letra.");
        return false;
    }
    if (!tieneDigito) {
        mostrarError("password-msg", "Debe contener al menos un dígito.");
        return false;
    }
    if (username.length > 0 && contieneTexto(pass, username)) {
        mostrarError("password-msg", "No puede contener el nombre de usuario.");
        return false;
    }

    mostrarError("password-msg", "");
    return true;
}

function validarConfirmar() {
    const pass     = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    if (confirmar === "") {
        mostrarError("confirmar-msg", "Debes confirmar tu contraseña.");
        return false;
    }
    if (confirmar !== pass) {
        mostrarError("confirmar-msg", "Las contraseñas no coinciden.");
        return false;
    }

    mostrarError("confirmar-msg", "");
    return true;
}

function validarDireccion() {
    const direccion = document.getElementById("direccion").value.trim();

    if (direccion === "") {
        mostrarError("direccion-msg", "La dirección es obligatoria.");
        return false;
    }

    mostrarError("direccion-msg", "");
    return true;
}

function validarComuna() {
    const comuna = document.getElementById("comuna").value;

    if (comuna === "") {
        mostrarError("comuna-msg", "Debes seleccionar una comuna.");
        return false;
    }

    mostrarError("comuna-msg", "");
    return true;
}

function validarTelefono() {
    const telefono = document.getElementById("telefono").value.trim();

    if (telefono === "") {
        mostrarError("telefono-msg", "El teléfono es obligatorio.");
        return false;
    }
    for (let i = 0; i < telefono.length; i++) {
        if (!esDigito(telefono[i])) {
            mostrarError("telefono-msg", "Solo se permiten números.");
            return false;
        }
    }
    if (telefono.length < 9 || telefono.length > 12) {
        mostrarError("telefono-msg", "Debe tener entre 9 y 12 dígitos.");
        return false;
    }

    mostrarError("telefono-msg", "");
    return true;
}

function validarURL() {
    const url = document.getElementById("url").value.trim();

    if (url === "") {
        mostrarError("url-msg", "");
        return true; // campo opcional
    }

    // Verificar que empiece con http:// o https://
    let tieneProtocolo = false;
    let resto = "";

    if (url.length > 7 &&
        url[0]==="h" && url[1]==="t" && url[2]==="t" && url[3]==="p" &&
        url[4]===":" && url[5]==="/" && url[6]==="/") {
        tieneProtocolo = true;
        resto = url.substring(7);
    }
    if (url.length > 8 &&
        url[0]==="h" && url[1]==="t" && url[2]==="t" && url[3]==="p" &&
        url[4]==="s" && url[5]===":" && url[6]==="/" && url[7]==="/") {
        tieneProtocolo = true;
        resto = url.substring(8);
    }

    if (!tieneProtocolo) {
        mostrarError("url-msg", "Debe comenzar con http:// o https://");
        return false;
    }
    if (resto === "") {
        mostrarError("url-msg", "URL incompleta.");
        return false;
    }

    let tienePunto = false;
    for (let i = 0; i < resto.length; i++) {
        if (resto[i] === ".") { tienePunto = true; break; }
    }
    if (!tienePunto) {
        mostrarError("url-msg", "La URL no parece válida.");
        return false;
    }

    mostrarError("url-msg", "");
    return true;
}

function validarAficiones() {
    if (arrayAficiones.length < 2) {
        mostrarError("hobby-msg", "Debes ingresar al menos 2 aficiones.");
        return false;
    }
    mostrarError("hobby-msg", "");
    return true;
}

// =====================================================
// FUNCIÓN PRINCIPAL: validar (llamada por onsubmit)
// =====================================================

function validar() {
    document.getElementById("banner-exito").style.display = "none";

    const usernameValido  = validarUsername();
    const passwordValido  = validarPassword();
    const confirmarValido = validarConfirmar();
    const direccionValida = validarDireccion();
    const comunaValida    = validarComuna();
    const telefonoValido  = validarTelefono();
    const urlValida       = validarURL();
    const aficionesValidas = validarAficiones();

    const formularioValido =
        usernameValido  &&
        passwordValido  &&
        confirmarValido &&
        direccionValida &&
        comunaValida    &&
        telefonoValido  &&
        urlValida       &&
        aficionesValidas;

    if (formularioValido) {
        // Construir objeto con los datos del usuario
        const datosUsuario = {
            username:  document.getElementById("username").value.trim(),
            password:  document.getElementById("password").value,
            direccion: {
                calle:  document.getElementById("direccion").value.trim(),
                comuna: document.getElementById("comuna").value
            },
            telefono:  document.getElementById("telefono").value.trim(),
            url:       document.getElementById("url").value.trim(),
            aficiones: arrayAficiones
        };

        console.log("Datos registrados:", datosUsuario);
        document.getElementById("banner-exito").style.display = "block";
    }

    // Retorna false siempre para no redirigir (no hay backend real)
    return false;
}

// =====================================================
// LIMPIAR FORMULARIO
// =====================================================

function limpiarFormulario() {
    const mensajes = [
        "username-msg","password-msg","confirmar-msg",
        "direccion-msg","comuna-msg","telefono-msg",
        "url-msg","hobby-msg"
    ];
    for (let i = 0; i < mensajes.length; i++) {
        document.getElementById(mensajes[i]).innerText = "";
    }
    arrayAficiones.length = 0;
    actualizarListaAficiones();
    document.getElementById("banner-exito").style.display = "none";
}
