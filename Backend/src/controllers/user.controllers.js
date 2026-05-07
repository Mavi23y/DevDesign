const userModel = require('../models/user.models');

exports.login = async (req, res) => {
    const { email, senha } = req.body;
    try {
        const usuario = await userModel.fazerLogin(email, senha);
        if (usuario) {
            return res.status(200).json({
                mensagem: "Logado com sucesso!",
                usuario: usuario
            });
        } else {
            return res.status(401).json({ mensagem: "Email ou senha errados!" });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ mensagem: "Erro no servidor ao tentar logar" });
    }
};