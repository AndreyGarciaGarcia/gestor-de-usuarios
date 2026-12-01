
import { obtenerUsuariosAPI } from "./api.js";
import { guardarUsuarios, cargarUsuarios } from "./storage.js";
import { eliminarUsuario, agregarUsuario, editarUsuario } from "./usuarios.js";

// Seleccionamos elementos del HTML
const buscador = document.getElementById("buscador");
const contenedor = document.getElementById("usuarios");

const nuevoNombre = document.getElementById("nuevoNombre");
const nuevoEmail = document.getElementById("nuevoEmail");
const anadir = document.getElementById("anadir");

// Recuperamos los usuarios guardados
let usuarios = cargarUsuarios();

// Obtener usuarios de la API
async function obtenerUsuarios() {

    if (usuarios.length > 0) {
        mostrarUsuarios(usuarios);
        return;
    }

    try {
        usuarios = await obtenerUsuariosAPI();

        guardarUsuarios(usuarios);

        mostrarUsuarios(usuarios);

    } catch (error) {
        console.log("Ha ocurrido un error:", error);
    }
}

// Mostrar usuarios
function mostrarUsuarios(lista) {

    contenedor.innerHTML = "";

    lista.forEach(function(usuario) {

        const elemento = document.createElement("div");

        const nombre = document.createElement("h3");
        nombre.textContent = usuario.name;

        const email = document.createElement("p");
        email.textContent = usuario.email;

        // Botón editar
        const editar = document.createElement("button");
        editar.textContent = "Editar";

        editar.addEventListener("click", function() {

            const nuevoNombre = prompt("Introduce el nuevo nombre:", usuario.name);
            const nuevoEmail = prompt("Introduce el nuevo email:", usuario.email);

            if (nuevoNombre === null || nuevoEmail === null) {
                return;
            }

            if (nuevoNombre.trim() === "" || nuevoEmail.trim() === "") {
                alert("Los campos no pueden estar vacíos");
                return;
            }

            editarUsuario(usuario, nuevoNombre.trim(), nuevoEmail.trim());

            guardarUsuarios(usuarios);
            mostrarUsuarios(usuarios);
        });

        elemento.appendChild(editar);

        // Botón eliminar
        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";

        eliminar.addEventListener("click", function() {

            usuarios = eliminarUsuario(usuarios, usuario.id);

            guardarUsuarios(usuarios);
            mostrarUsuarios(usuarios);
        });

        elemento.appendChild(eliminar);
        elemento.appendChild(nombre);
        elemento.appendChild(email);

        contenedor.appendChild(elemento);
    });
}

// Buscador
buscador.addEventListener("input", function() {

    const texto = buscador.value.toLowerCase();

    const usuariosFiltrados = usuarios.filter(function(usuario) {
        return usuario.name.toLowerCase().includes(texto);
    });

    mostrarUsuarios(usuariosFiltrados);
});

// Añadir usuarios
anadir.addEventListener("click", function() {

    const nombre = nuevoNombre.value.trim();
    const email = nuevoEmail.value.trim();

    if (nombre === "" || email === "") {
        alert("Rellena todos los campos");
        return;
    }

    usuarios = agregarUsuario(usuarios, nombre, email);

    guardarUsuarios(usuarios);

    buscador.value = "";
    mostrarUsuarios(usuarios);

    nuevoNombre.value = "";
    nuevoEmail.value = "";
});

// Iniciar aplicación
obtenerUsuarios();
