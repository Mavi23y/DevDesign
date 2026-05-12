const db = require('../config/db'); 

const Cor = {
    criar: async (usuarios_id, nome, hexadecimal, rgb, data_hora) => {
        const sql = "INSERT INTO cores (usuarios_id, nome, hexadecimal, rgb, data_hora) VALUES (?, ?, ?, ?, ?)";
        return db.query(sql, [usuarios_id, nome, hexadecimal, rgb, data_hora]);
    },
    listarTodas: async () => {
    const [rows] = await db.query("SELECT * FROM cores ORDER BY id DESC");
    return rows; 
}
};

module.exports = Cor;