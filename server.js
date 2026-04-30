const express = require('express');
const app = express();

// Permite receber JSON no body
app.use(express.json());

// Importa as rotas
const testeRoutes = require('./routes/teste');

// Usa as rotas com prefixo /api
app.use('/api', testeRoutes);

// Porta do servidor
const PORT = 3000;

// Inicializa o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});