const form = document.getElementById('formulario-usuario');
const tablaBody = document.getElementById('tabla-body');
const mensaje = document.getElementById('mensaje');
const buscador = document.getElementById('buscador');
const totalUsuarios = document.getElementById('total-usuarios');
const resultadosBusqueda = document.getElementById('resultados-busqueda');
const formTitulo = document.getElementById('form-titulo');
const btnSubmit = document.getElementById('btn-submit');
const btnCancelar = document.getElementById('btn-cancelar');

let usuarios = [];
let editandoId = null;

window.addEventListener('DOMContentLoaded', cargarUsuarios);
form.addEventListener('submit', guardarUsuario);
btnCancelar.addEventListener('click', cancelarEdicion);
buscador.addEventListener('input', renderUsuarios);

tablaBody.addEventListener('click', async (event) => {
  const boton = event.target.closest('button[data-action]');
  if (!boton) return;

  const id = Number(boton.dataset.id);
  const accion = boton.dataset.action;

  if (accion === 'editar') editarUsuario(id);
  if (accion === 'eliminar') await eliminarUsuario(id);
});

async function cargarUsuarios() {
  try {
    const respuesta = await fetch('/api/usuarios');
    usuarios = await leerRespuesta(respuesta);
    renderUsuarios();
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudieron cargar los usuarios.', 'error');
    renderEstadoVacio('No se pudo cargar la lista de usuarios.');
  }
}

function renderUsuarios() {
  const texto = buscador.value.trim().toLowerCase();
  const filtrados = usuarios.filter((usuario) => {
    return (
      usuario.nombre.toLowerCase().includes(texto) ||
      usuario.email.toLowerCase().includes(texto)
    );
  });

  totalUsuarios.textContent = String(usuarios.length);
  resultadosBusqueda.textContent = String(filtrados.length);
  tablaBody.innerHTML = '';

  if (!filtrados.length) {
    const mensajeVacio = usuarios.length
      ? 'No hay usuarios que coincidan con la busqueda.'
      : 'Todavia no hay usuarios registrados.';
    renderEstadoVacio(mensajeVacio);
    return;
  }

  filtrados.forEach((usuario) => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td><span class="usuario-nombre">${escapeHtml(usuario.nombre)}</span></td>
      <td><span class="usuario-email">${escapeHtml(usuario.email)}</span></td>
      <td class="celda-acciones">
        <button type="button" class="accion accion-editar" data-action="editar" data-id="${usuario.id}">Editar</button>
        <button type="button" class="accion accion-eliminar" data-action="eliminar" data-id="${usuario.id}">Eliminar</button>
      </td>
    `;
    tablaBody.appendChild(fila);
  });
}

async function guardarUsuario(event) {
  event.preventDefault();
  limpiarMensaje();

  const datos = obtenerDatosFormulario();
  const error = validarDatos(datos);
  if (error) {
    mostrarMensaje(error, 'error');
    return;
  }

  const url = editandoId ? `/api/usuarios/${editandoId}` : '/api/usuarios';
  const metodo = editandoId ? 'PUT' : 'POST';

  try {
    btnSubmit.disabled = true;

    const respuesta = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(datos)
    });

    await leerRespuesta(respuesta);
    mostrarMensaje(editandoId ? 'Usuario actualizado correctamente.' : 'Usuario creado correctamente.', 'exito');
    cancelarEdicion();
    await cargarUsuarios();
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudo guardar el usuario.', 'error');
  } finally {
    btnSubmit.disabled = false;
  }
}

function editarUsuario(id) {
  const usuario = usuarios.find((item) => item.id === id);
  if (!usuario) return;

  limpiarMensaje();
  document.getElementById('nombre').value = usuario.nombre;
  document.getElementById('email').value = usuario.email;

  editandoId = id;
  formTitulo.textContent = 'Editar usuario';
  btnSubmit.textContent = 'Actualizar usuario';
  btnCancelar.hidden = false;
  document.getElementById('nombre').focus();
}

async function eliminarUsuario(id) {
  const confirmado = window.confirm('¿Eliminar este usuario? Esta accion no se puede deshacer.');
  if (!confirmado) return;

  try {
    limpiarMensaje();
    const respuesta = await fetch(`/api/usuarios/${id}`, { method: 'DELETE' });
    await leerRespuesta(respuesta);

    if (editandoId === id) cancelarEdicion();
    mostrarMensaje('Usuario eliminado correctamente.', 'exito');
    await cargarUsuarios();
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudo eliminar el usuario.', 'error');
  }
}

function cancelarEdicion() {
  form.reset();
  editandoId = null;
  formTitulo.textContent = 'Nuevo usuario';
  btnSubmit.textContent = 'Guardar usuario';
  btnCancelar.hidden = true;
}

function obtenerDatosFormulario() {
  return {
    nombre: document.getElementById('nombre').value.trim(),
    email: document.getElementById('email').value.trim().toLowerCase()
  };
}

function validarDatos(datos) {
  if (!datos.nombre) return 'El nombre es obligatorio.';
  if (!datos.email) return 'El email es obligatorio.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) return 'El email no tiene un formato valido.';
  return '';
}

async function leerRespuesta(respuesta) {
  const contenido = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(contenido.error || 'Ocurrio un error en la solicitud.');
  }
  return contenido;
}

function renderEstadoVacio(texto) {
  tablaBody.innerHTML = `
    <tr>
      <td colspan="3" class="estado-vacio">${escapeHtml(texto)}</td>
    </tr>
  `;
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `mensaje visible ${tipo}`;
}

function limpiarMensaje() {
  mensaje.textContent = '';
  mensaje.className = 'mensaje';
}

function escapeHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
