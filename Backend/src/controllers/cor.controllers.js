const Cor = require('../models/cor.models');

exports.salvarCor = async (req, res) => {
    const { usuarios_id, nome, hexadecimal, rgb, data_hora} = req.body;
    console.log("Recebido para salvar:", { usuarios_id, nome, hexadecimal, rgb, data_hora }); 

    try {
        await Cor.criar(usuarios_id, nome, hexadecimal, rgb, data_hora);
        res.status(201).json({ mensagem: "Cor salva com sucesso!" });
    } catch (error) {
        console.error("ERRO DETALHADO NO BACKEND:", error); // <---  TERMINAL
        res.status(500).json({ mensagem: error.message });
    }
};