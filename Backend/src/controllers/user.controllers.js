const usuarios = require('../models/usuarios.model');

const createUsuarios = async (req, res) => {
  try {
    
    const { nome, email, senha } = req.body;

    const usuariosData = {
      nome,
      email,
      senha,
    };

    const newUsuarios = await usuariosModel.create(usuariosData);
    
    res.status(201).json(newUsuarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro ao criar usuarios', error: error.message });
  }
};