const axios = require('axios');

async function getAddressByCep(cep) {
  try {
    // Remove caracteres não numéricos
    const cleanCep = cep.replace(/\D/g, '');
    if (!cleanCep || cleanCep.length !== 8) {
      return null; // CEP inválido
    }

    const response = await axios.get(
      `https://viacep.com.br/ws/${cleanCep}/json/`,
    );
    const data = response.data;

    if (data.erro) {
      return null; // CEP não encontrado
    }

    return {
      cep: data.cep,
      logradouro: data.logradouro || '',
      complemento: data.complemento || '',
      bairro: data.bairro || '',
      cidade: data.localidade || '',
      estado: data.uf || '',
    };
  } catch (error) {
    console.warn('Erro ao buscar CEP:', error.message);
    return null; // Retorna null em caso de erro
  }
}

module.exports = { getAddressByCep };
