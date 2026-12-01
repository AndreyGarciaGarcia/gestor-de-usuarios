export function agregarUsuario(usuarios, nombre, email) {
    const nuevoUsuario = {
        id: Date.now(),
        name: nombre,
        email: email
    };

    usuarios.push(nuevoUsuario);

    return usuarios;
}