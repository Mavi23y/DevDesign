const Cor = require('../models/cor.models');

exports.salvarCor = async (req, res) => {
    const { nome, hex, rgb, usuario_id } = req.body;
    try {
        await Cor.criar(nome, hex, rgb, usuario_id);
        res.status(201).json({ mensagem: "Cor salva com sucesso!" });
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao salvar no banco", error });
    }
};