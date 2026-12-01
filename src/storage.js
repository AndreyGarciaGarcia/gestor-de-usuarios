export function guardarUsuarios(usuarios) {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

export function cargarUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
}
