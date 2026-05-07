const db = require('../config/db'); 

const Cor = {
    criar: async (nome, hex, rgb, usuario_id) => {
        const sql = "INSERT INTO cores (nome, hex, rgb, usuario_id) VALUES (?, ?, ?, ?)";
        return db.query(sql, [nome, hex, rgb, usuario_id]);
    },
    listarTodas: async () => {
        return db.query("SELECT * FROM cores ORDER BY id DESC");
    }
};

module.exports = Cor;