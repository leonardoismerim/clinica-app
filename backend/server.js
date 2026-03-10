const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// export app for serverless (Vercel) deployments
module.exports = app;

app.use(cors());
app.use(express.json());

// Rota teste
app.get('/', (req, res) => res.send('API da clínica no ar'));

// conectar ao Mongo
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch((err) => console.error('Erro Mongo', err));

// portas
const PORT = process.env.PORT || 5000;

// start server when running directly (not as serverless function)
if (require.main === module) {
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}

app.use('/api/auth', require('./routes/auth'));
app.use('/api/appointments', require('./routes/appointments'));
