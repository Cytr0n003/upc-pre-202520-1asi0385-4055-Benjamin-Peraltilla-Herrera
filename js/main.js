const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

if (nav && abrir && cerrar) {
    abrir.addEventListener("click", () => {
        nav.classList.add("visible");
    });
    cerrar.addEventListener("click", () => {
        nav.classList.remove("visible");
    });
}

function validarLogin(event) {
    event.preventDefault(); 
    const usuarioInput = document.getElementById("usuario");
    const claveInput = document.getElementById("clave");

    if (!usuarioInput || !claveInput) {
        console.error("No encuentro los inputs usuario o clave");
        return false;
    }

    const usuarioTexto = usuarioInput.value.trim().toLowerCase();
    const claveTexto = claveInput.value.trim().toLowerCase();
    if (!usuarioTexto.endsWith("@gmail.com")) {
        alert("Error: Solo se permiten correos de Gmail (ejemplo@gmail.com)");
        usuarioInput.focus();
        return false;
    }
    if (claveTexto === "ok") {
        alert("¡Bienvenido!");
        window.location.href = "index.html"; 
    } else {
        alert("Contraseña incorrecta (Pista: es 'ok').");
        claveInput.value = ""; 
        claveInput.focus();
    }
}