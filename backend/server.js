require('dotenv').config(); // carrega variáveis do .env logo no início

const { Sequelize } = require('sequelize');
const config = require('./config/config.json').development;
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com Postgres via Sequelize
const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
  }
);

sequelize.authenticate()
  .then(() => console.log('Conectado ao Postgres com sucesso 🚀'))
  .catch(err => console.error('Erro ao conectar ao Postgres:', err));

// Rotas
const taskRoutes = require('./routes/task');
app.use('/tasks', taskRoutes);

const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

// Porta
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
