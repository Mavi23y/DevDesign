const db = require('../config/db');

const userModel = {
    fazerLogin: async (email, senha) => {
       
        const sql = `
            SELECT id, nome, email, url_imagem,
            (SELECT COUNT(*) FROM cores WHERE usuarios_id = u.id) as total_cores,
            (SELECT COUNT(*) FROM projetos WHERE usuarios_id = u.id) as total_projetos
            FROM usuarios u
            WHERE email = ? AND senha = ?
        `;
        
       
        const [rows] = await db.execute(sql, [email, senha]);
        return rows[0]; // Retorna o primeiro usuário encontrado ou undefined
    }
};

module.exports = userModel;