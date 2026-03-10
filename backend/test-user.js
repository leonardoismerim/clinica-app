// Teste rápido do modelo User
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function test() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado ao MongoDB');
    console.log('User type:', typeof User);
    console.log('User keys:', Object.keys(User || {}));

    const user = new User({
      name: 'Teste',
      email: 'teste@example.com',
      password: '123456',
      role: 'paciente',
    });
    await user.save();
    console.log('Usuário criado:', user);

    await mongoose.disconnect();
  } catch (error) {
    console.error('Erro:', error);
  }
}

test();
