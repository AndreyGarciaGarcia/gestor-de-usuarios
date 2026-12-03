const db = require('../config/db');

const usuarioModel = {
  getAll: (callback) => {
    db.all('SELECT * FROM usuarios ORDER BY id DESC', [], (err, rows) => {
      callback(err, rows);
    });
  },

  getById: (id, callback) => {
    db.get('SELECT * FROM usuarios WHERE id = ?', [id], (err, row) => {
      callback(err, row);
    });
  },

  create: (nombre, email, callback) => {
    db.run(
      'INSERT INTO usuarios (nombre, email) VALUES (?, ?)',
      [nombre, email],
      function (err) {
        callback(err, { id: this.lastID, nombre, email });
      }
    );
  },

  update: (id, nombre, email, callback) => {
    db.run(
      'UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?',
      [nombre, email, id],
      function (err) {
        callback(err, { changes: this.changes });
      }
    );
  },

  delete: (id, callback) => {
    db.run('DELETE FROM usuarios WHERE id = ?', [id], function (err) {
      callback(err, { changes: this.changes });
    });
  }
};

module.exports = usuarioModel;
