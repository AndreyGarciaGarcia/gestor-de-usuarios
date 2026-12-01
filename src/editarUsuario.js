export function editarUsuario(usuario, nombre, email) {
    usuario.name = nombre;
    usuario.email = email;

    return usuario;
}