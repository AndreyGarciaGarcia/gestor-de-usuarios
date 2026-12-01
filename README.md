
# Gestor de usuarios

Aplicación web de gestión de usuarios desarrollada con HTML, CSS y JavaScript. Permite consultar, buscar, añadir, editar y eliminar usuarios mediante una interfaz intuitiva, con persistencia de datos en el navegador.

## Características

- Obtener usuarios desde una API REST.
- Mostrar usuarios en una interfaz dinámica.
- Buscar usuarios por nombre.
- Añadir nuevos usuarios.
- Editar usuarios existentes.
- Eliminar usuarios.
- Guardar los datos en LocalStorage.
- Arquitectura modular con ES Modules.
- Diseño responsive adaptable a diferentes dispositivos.

## Tecnologías

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- LocalStorage
- Git y GitHub

## API utilizada

Los usuarios iniciales se obtienen de JSONPlaceholder:

https://jsonplaceholder.typicode.com/users

## Estructura del proyecto

```text
gestor-de-usuarios/
│
├── index.html
├── style.css
│
└── src/
    ├── app.js
    ├── api.js
    ├── storage.js
    └── usuarios.js
```

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/TU-USUARIO/gestor-de-usuarios.git
   ```

2. Abrir la carpeta del proyecto en tu editor.

3. Ejecutar el proyecto mediante un servidor local, por ejemplo, Live Server o XAMPP.

> Se recomienda utilizar un servidor local para que los módulos JavaScript funcionen correctamente.

## Aprendizajes

Este proyecto permite practicar manipulación del DOM, eventos, programación asíncrona, consumo de APIs, gestión de arrays y objetos, almacenamiento local y organización del código mediante módulos.

## Autor

Desarrollado como proyecto de portfolio para practicar y demostrar conocimientos de desarrollo web frontend.
