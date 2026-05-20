// ============================================================
//  ARREGLO GLOBAL DE AFICIONES
// ============================================================
var aficiones = [];

// ============================================================
//  FUNCIONES DE AFICIONES (arreglo + DOM)
// ============================================================

function agregarAficion() {
  var input = document.getElementById("inputAficion");
  var valor = input.value.trim();

  if (valor === "") return;

  // Evitar duplicados
  for (var i = 0; i < aficiones.length; i++) {
    if (aficiones[i].toLowerCase() === valor.toLowerCase()) {
      input.value = "";
      return;
    }
  }

  aficiones.push(valor);
  input.value = "";
  renderizarAficiones();
  mostrarError("err-aficiones", "");
}

function eliminarAficion(indice) {
  aficiones.splice(indice, 1);
  renderizarAficiones();
}

function renderizarAficiones() {
  var lista = document.getElementById("listaAficiones");
  lista.innerHTML = "";

  for (var i = 0; i < aficiones.length; i++) {
    var tag = document.createElement("span");
    tag.className = "hobby-tag";

    var texto = document.createTextNode(aficiones[i]);
    tag.appendChild(texto);

    var btn = document.createElement("button");
    btn.textContent = "×";
    btn.setAttribute("data-indice", i);
    btn.onclick = function () {
      eliminarAficion(Number(this.getAttribute("data-indice")));
    };

    tag.appendChild(btn);
    lista.appendChild(tag);
  }
}

// Permitir agregar afición con Enter
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("inputAficion").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      agregarAficion();
    }
  });
});

// ============================================================
//  FUNCIONES DE VALIDACIÓN (sin REGEX, sin atributos HTML)
// ============================================================

function estaVacio(valor) {
  return valor.trim() === "";
}

function esLetra(caracter) {
  var letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return letras.indexOf(caracter) !== -1;
}

function esDigito(caracter) {
  return caracter >= "0" && caracter <= "9";
}

function esCaracterPermitido(caracter) {
  // Solo letras básicas sin acento y dígitos
  var permitidos = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return permitidos.indexOf(caracter) !== -1;
}

// --- Valida nombre de usuario ---
function validarUsername(nombre) {
  if (estaVacio(nombre)) {
    return "El nombre de usuario es obligatorio.";
  }
  if (nombre.length < 5 || nombre.length > 10) {
    return "Debe tener entre 5 y 10 caracteres.";
  }
  // Debe comenzar con letra
  if (!esLetra(nombre[0])) {
    return "Debe comenzar con una letra.";
  }
  // Sin caracteres especiales ni acentos
  for (var i = 0; i < nombre.length; i++) {
    if (!esCaracterPermitido(nombre[i])) {
      return "No puede contener símbolos ni letras acentuadas.";
    }
  }
  // Los dígitos solo al final: una vez que aparece un dígito, lo que sigue debe ser dígito
  var encontroDigito = false;
  for (var j = 0; j < nombre.length; j++) {
    if (esDigito(nombre[j])) {
      encontroDigito = true;
    } else if (encontroDigito) {
      // Hay una letra DESPUÉS de un dígito → error
      return "Los números solo pueden ir al final.";
    }
  }
  return "";
}

// --- Valida contraseña ---
function validarPassword(pass, username) {
  if (estaVacio(pass)) {
    return "La contraseña es obligatoria.";
  }
  if (pass.length < 3 || pass.length > 6) {
    return "Debe tener entre 3 y 6 caracteres.";
  }

  var tieneLetra  = false;
  var tieneDigito = false;

  for (var i = 0; i < pass.length; i++) {
    if (esLetra(pass[i]))  tieneLetra  = true;
    if (esDigito(pass[i])) tieneDigito = true;
  }

  if (!tieneLetra)  return "Debe contener al menos una letra.";
  if (!tieneDigito) return "Debe contener al menos un dígito.";

  // No puede contener el nombre de usuario (comparación sin distinción de mayúsculas)
  var passLower = pass.toLowerCase();
  var userLower = username.toLowerCase();

  // Buscar username dentro del pass manualmente
  if (username.length > 0 && userLower.length <= passLower.length) {
    for (var k = 0; k <= passLower.length - userLower.length; k++) {
      var coincide = true;
      for (var m = 0; m < userLower.length; m++) {
        if (passLower[k + m] !== userLower[m]) {
          coincide = false;
          break;
        }
      }
      if (coincide) return "No puede contener el nombre de usuario.";
    }
  }

  return "";
}

// --- Valida confirmación de contraseña ---
function validarConfirmar(confirmar, pass) {
  if (estaVacio(confirmar)) {
    return "Debes confirmar tu contraseña.";
  }
  if (confirmar !== pass) {
    return "Las contraseñas no coinciden.";
  }
  return "";
}

// --- Valida dirección ---
function validarDireccion(dir) {
  if (estaVacio(dir)) {
    return "La dirección es obligatoria.";
  }
  return "";
}

// --- Valida comuna ---
function validarComuna(comuna) {
  if (comuna === "") {
    return "Debes seleccionar una comuna.";
  }
  return "";
}

// --- Valida teléfono ---
function validarTelefono(tel) {
  if (estaVacio(tel)) {
    return "El teléfono es obligatorio.";
  }
  // Solo dígitos
  for (var i = 0; i < tel.length; i++) {
    if (!esDigito(tel[i])) {
      return "Solo se permiten números (sin espacios ni guiones).";
    }
  }
  // Entre 9 y 12 dígitos
  if (tel.length < 9 || tel.length > 12) {
    return "Debe tener entre 9 y 12 dígitos.";
  }
  return "";
}

// --- Valida URL (campo opcional) ---
function validarURL(url) {
  if (url.trim() === "") return ""; // Es opcional

  // Debe comenzar con http:// o https://
  var tieneHttp  = false;
  var sinProtocolo = "";

  if (url.length > 7 && url[0]==="h" && url[1]==="t" && url[2]==="t" && url[3]==="p" && url[4]===":" && url[5]==="/" && url[6]==="/") {
    tieneHttp    = true;
    sinProtocolo = url.substring(7);
  }
  if (url.length > 8 && url[0]==="h" && url[1]==="t" && url[2]==="t" && url[3]==="p" && url[4]==="s" && url[5]===":" && url[6]==="/" && url[7]==="/") {
    tieneHttp    = true;
    sinProtocolo = url.substring(8);
  }

  if (!tieneHttp) {
    return "Debe comenzar con http:// o https://";
  }

  // Debe tener al menos un punto en el dominio y no puede estar vacío
  if (sinProtocolo.length === 0) {
    return "URL incompleta.";
  }

  var tienePunto = false;
  for (var i = 0; i < sinProtocolo.length; i++) {
    if (sinProtocolo[i] === ".") { tienePunto = true; break; }
  }

  if (!tienePunto) {
    return "La URL no parece válida (falta dominio).";
  }

  return "";
}

// --- Valida aficiones ---
function validarAficiones() {
  if (aficiones.length < 2) {
    return "Debes ingresar al menos 2 aficiones.";
  }
  return "";
}

// ============================================================
//  FUNCIONES DOM: mostrar / limpiar errores y estados
// ============================================================

function mostrarError(idSpan, mensaje) {
  var span = document.getElementById(idSpan);
  if (!span) return;
  span.textContent = mensaje;
  span.style.display = mensaje !== "" ? "block" : "none";
}

function marcarCampo(idInput, esValido) {
  var campo = document.getElementById(idInput);
  if (!campo) return;
  if (esValido) {
    campo.classList.remove("campo-error");
    campo.classList.add("campo-ok");
  } else {
    campo.classList.remove("campo-ok");
    campo.classList.add("campo-error");
  }
}

// ============================================================
//  FUNCIÓN PRINCIPAL: enviar formulario
// ============================================================

function enviarFormulario() {
  // Ocultar banner de éxito previo
  document.getElementById("successBanner").style.display = "none";

  // Leer valores
  var username  = document.getElementById("username").value.trim();
  var password  = document.getElementById("password").value;
  var confirmar = document.getElementById("confirmar").value;
  var direccion = document.getElementById("direccion").value.trim();
  var comuna    = document.getElementById("comuna").value;
  var telefono  = document.getElementById("telefono").value.trim();
  var url       = document.getElementById("url").value.trim();

  // Ejecutar validaciones
  var errUsername  = validarUsername(username);
  var errPassword  = validarPassword(password, username);
  var errConfirmar = validarConfirmar(confirmar, password);
  var errDireccion = validarDireccion(direccion);
  var errComuna    = validarComuna(comuna);
  var errTelefono  = validarTelefono(telefono);
  var errURL       = validarURL(url);
  var errAficiones = validarAficiones();

  // Mostrar errores y marcar campos
  mostrarError("err-username",  errUsername);
  mostrarError("err-password",  errPassword);
  mostrarError("err-confirmar", errConfirmar);
  mostrarError("err-direccion", errDireccion);
  mostrarError("err-comuna",    errComuna);
  mostrarError("err-telefono",  errTelefono);
  mostrarError("err-url",       errURL);
  mostrarError("err-aficiones", errAficiones);

  marcarCampo("username",  errUsername  === "");
  marcarCampo("password",  errPassword  === "");
  marcarCampo("confirmar", errConfirmar === "");
  marcarCampo("direccion", errDireccion === "");
  marcarCampo("comuna",    errComuna    === "");
  marcarCampo("telefono",  errTelefono  === "");
  if (url !== "") marcarCampo("url", errURL === "");

  // ¿Todo válido?
  var formularioValido =
    errUsername  === "" &&
    errPassword  === "" &&
    errConfirmar === "" &&
    errDireccion === "" &&
    errComuna    === "" &&
    errTelefono  === "" &&
    errURL       === "" &&
    errAficiones === "";

  if (!formularioValido) return;

  // ── Construir objeto con los datos del usuario ──
  var datosUsuario = {
    username:  username,
    password:  password,
    direccion: {
      calle:  direccion,
      comuna: comuna
    },
    telefono:  telefono,
    url:       url,
    aficiones: aficiones
  };

  console.log("Datos registrados:", datosUsuario);

  // Mostrar banner de éxito
  document.getElementById("successBanner").style.display = "block";

  // Opcional: limpiar formulario
  document.getElementById("username").value  = "";
  document.getElementById("password").value  = "";
  document.getElementById("confirmar").value = "";
  document.getElementById("direccion").value = "";
  document.getElementById("comuna").value    = "";
  document.getElementById("telefono").value  = "";
  document.getElementById("url").value       = "";
  aficiones = [];
  renderizarAficiones();

  // Quitar marcas de validación
  var campos = ["username","password","confirmar","direccion","comuna","telefono","url"];
  for (var i = 0; i < campos.length; i++) {
    var c = document.getElementById(campos[i]);
    if (c) { c.classList.remove("campo-ok","campo-error"); }
  }
}
