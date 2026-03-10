const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getAddressByCep } = require('../utils/cepService');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, cep } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nome, email e senha são obrigatórios' });
    }

    const hash = await bcrypt.hash(password, 10);

    let address = null;
    if (cep && cep.trim()) {
      address = await getAddressByCep(cep);
    }

    const user = await User.create({
      name,
      email,
      password: hash,
      role: role || 'paciente',
      address,
    });

    res.status(201).json({
      id: user._id,
      message: 'Usuário criado com sucesso',
      address: address || { info: 'CEP será preenchido posteriormente' }
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ error: 'Email já cadastrado' });
    } else {
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Credenciais inválidas' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Credenciais inválidas' });
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
    );
    res.json({
      token,
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, cep } = req.body;
    const hash = await bcrypt.hash(password, 10);

    let address = null;
    if (cep) {
      try {
        address = await getAddressByCep(cep);
      } catch (error) {
        console.warn('CEP inválido:', error.message);
      }
    }

    const user = await User.create({
      name,
      email,
      password: hash,
      role,
      address,
    });

    res.status(201).json({
      id: user._id,
      message: 'Usuário criado com sucesso',
      address,
    });
  } catch (error) {
    console.error('Erro no registro:', error);
    if (error.code === 11000) {
      res.status(400).json({ error: 'Email já cadastrado' });
    } else {
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Tentando login:', email);
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Credenciais inválidas' });
    console.log('Usuário encontrado:', user._id);
    const ok = await bcrypt.compare(password, user.password);
    console.log('Senha ok:', ok);
    if (!ok) return res.status(400).json({ error: 'Credenciais inválidas' });
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
    );
    res.json({
      token,
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};
