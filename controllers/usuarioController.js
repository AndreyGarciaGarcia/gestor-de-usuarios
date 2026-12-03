const usuarioModel = require('../models/usuarioModel');

function esEmailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const usuarioController = {
  listarTodos: (req, res) => {
    usuarioModel.getAll((err, usuarios) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(usuarios);
    });
  },

  obtenerPorId: (req, res) => {
    const id = parseInt(req.params.id, 10);
    usuarioModel.getById(id, (err, usuario) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json(usuario);
    });
  },

  crear: (req, res) => {
    const nombre = typeof req.body.nombre === 'string' ? req.body.nombre.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';

    if (!nombre || !email) {
      return res.status(400).json({ error: 'Nombre y email son obligatorios' });
    }

    if (!esEmailValido(email)) {
      return res.status(400).json({ error: 'El email no tiene un formato valido' });
    }

    usuarioModel.create(nombre, email, (err, usuario) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ mensaje: 'Usuario creado correctamente', usuario });
    });
  },

  actualizar: (req, res) => {
    const id = parseInt(req.params.id, 10);
    const nombre = typeof req.body.nombre === 'string' ? req.body.nombre.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';

    if (!nombre || !email) {
      return res.status(400).json({ error: 'Nombre y email son obligatorios' });
    }

    if (!esEmailValido(email)) {
      return res.status(400).json({ error: 'El email no tiene un formato valido' });
    }

    usuarioModel.getById(id, (err, existente) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!existente) return res.status(404).json({ error: 'Usuario no encontrado' });

      usuarioModel.update(id, nombre, email, (updateErr) => {
        if (updateErr) return res.status(500).json({ error: updateErr.message });
        res.json({ mensaje: 'Usuario actualizado correctamente', usuario: { id, nombre, email } });
      });
    });
  },

  eliminar: (req, res) => {
    const id = parseInt(req.params.id, 10);
    usuarioModel.delete(id, (err, resultado) => {
      if (err) return res.status(500).json({ error: err.message });
      if (resultado.changes === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json({ mensaje: 'Usuario eliminado correctamente' });
    });
  }
};

module.exports = usuarioController;
