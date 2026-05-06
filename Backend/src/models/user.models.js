const db = require('../config/db');

const usuarios= {
  create: (data, callback) => {
    const query = 'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)';
    db.query(query, [data.nome, data.email, data.senha], callback);
  }
};

module.exports = usuarios;