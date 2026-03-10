const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: String,
  role: { type: String, enum: ['paciente', 'secretario'], default: 'paciente' },
  address: {
    cep: String,
    logradouro: String,
    complemento: String,
    bairro: String,
    cidade: String,
    estado: String,
  },
});

module.exports = mongoose.model('User', userSchema);
