# Gestor de usuarios

Aplicacion full-stack para gestionar usuarios con Node.js, Express, SQLite y un frontend en HTML, CSS y JavaScript.

## Funcionalidades

- Listar usuarios
- Crear usuarios
- Editar usuarios
- Eliminar usuarios
- Buscar por nombre o email
- Persistencia en SQLite

## Tecnologias

- **Backend:** Node.js, Express
- **Base de datos:** SQLite
- **Frontend:** HTML, CSS, JavaScript vanilla

## Estructura

```text
gestor-usuarios/
├── config/         # Conexion a la base de datos
├── controllers/    # Logica de endpoints
├── models/         # Consultas SQL
├── routes/         # Rutas de la API
├── public/         # Frontend
├── app.js          # Configuracion de Express
├── server.js       # Entrada del servidor
└── package.json
```

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npm start
```

Abrir en el navegador:

```text
http://localhost:3000
```

## API

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/api/usuarios` | Obtener todos los usuarios |
| GET | `/api/usuarios/:id` | Obtener usuario por ID |
| POST | `/api/usuarios` | Crear usuario |
| PUT | `/api/usuarios/:id` | Actualizar usuario |
| DELETE | `/api/usuarios/:id` | Eliminar usuario |

### Ejemplo POST/PUT

```json
{
  "nombre": "Ana Garcia",
  "email": "ana@correo.com"
}
```

## Despliegue

El repo incluye `render.yaml` para desplegarlo en Render.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/AndreyGarciaGarcia/gestor-de-usuarios)

> Nota: en el plan gratuito de Render, SQLite se reinicia si el servicio se redeploya o entra en suspensión. Para una demo persistente haría falta disco persistente o una base de datos externa.
