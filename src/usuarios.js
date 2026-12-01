export function eliminarUsuario(usuarios, id) {
    return usuarios.filter(function(usuario) {
        return usuario.id !== id;
    });
}

export function agregarUsuario(usuarios, nombre, email) {
    const nuevoUsuario = {
        id: Date.now(),
        name: nombre,
        email: email
    };

    usuarios.push(nuevoUsuario);

    return usuarios;
}

export function editarUsuario(usuario, nombre, email) {
    usuario.name = nombre;
    usuario.email = email;

    return usuario;
}
