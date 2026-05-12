const express = require('express');
const cors = require('cors');
require('dotenv').config();

const userRoutes = require('./routes/user.routes'); 
const corController = require('./controllers/cor.controllers');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/usuarios', userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Rodando na porta: ${PORT}`);
});

// Cores
app.post('/cores/cadastrar', corController.salvarCor);

app.get('/cores', async (req, res) => {
    try {
        const Cor = require('./models/cor.model'); 
        const [rows] = await Cor.listarTodas();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao buscar cores" });
    }
});