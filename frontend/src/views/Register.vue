<template>
  <div class="login-register-container">
    <div class="form-wrapper">
      <h2>Cadastro</h2>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="name">Nome Completo:</label>
          <input
            v-model="form.name"
            id="name"
            type="text"
            placeholder="Seu nome"
            required
          />
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input
            v-model="form.email"
            id="email"
            type="email"
            placeholder="seu@email.com"
            required
          />
        </div>
        <div class="form-group">
          <label for="cep">CEP:</label>
          <input
            v-model="form.cep"
            id="cep"
            type="text"
            placeholder="00000-000"
            @blur="formatCep"
          />
          <small v-if="addressData" class="address-info">
            {{ addressData.logradouro }}, {{ addressData.bairro }},
            {{ addressData.cidade }}
          </small>
        </div>
        <div class="form-group">
          <label for="password">Senha:</label>
          <input
            v-model="form.password"
            id="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>
        <div class="form-group">
          <label for="role">Tipo de Usuário:</label>
          <select v-model="form.role" id="role" required>
            <option value="paciente">Paciente</option>
            <option value="secretario">Secretário</option>
          </select>
        </div>
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? 'Cadastrando...' : 'Cadastrar' }}
        </button>
      </form>
      <p class="switch-form">
        Já tem conta? <router-link to="/login">Faça login aqui</router-link>
      </p>
      <div v-if="error" class="error-message">{{ error }}</div>
      <div v-if="success" class="success-message">{{ success }}</div>
    </div>
  </div>
</template>

<script>
import api from '../utils/api.js';

export default {
  name: 'Register',
  data() {
    return {
      form: {
        name: '',
        email: '',
        cep: '',
        password: '',
        role: 'paciente',
      },
      addressData: null,
      loading: false,
      error: '',
      success: '',
    };
  },
  methods: {
    formatCep() {
      let cep = this.form.cep.replace(/\D/g, '');
      if (cep.length > 5) {
        cep = cep.slice(0, 5) + '-' + cep.slice(5, 8);
      }
      this.form.cep = cep;
    },
    async handleRegister() {
      this.loading = true;
      this.error = '';
      this.success = '';
      
      // Validação básica
      if (!this.form.name || !this.form.email || !this.form.password) {
        this.error = 'Por favor, preencha todos os campos obrigatórios';
        this.loading = false;
        return;
      }

      try {
        const payload = {
          name: this.form.name.trim(),
          email: this.form.email.trim(),
          password: this.form.password,
          role: this.form.role
        };

        // Incluir CEP apenas se preenchido
        if (this.form.cep && this.form.cep.trim() !== '-') {
          payload.cep = this.form.cep;
        }

        const response = await api.post('/auth/register', payload);
        const { address } = response.data;
        this.addressData = address;
        this.success = 'Cadastro realizado com sucesso! Redirecionando para login...';
        
        setTimeout(() => {
          this.$router.push({ name: 'Login' });
        }, 2000);
      } catch (error) {
        console.error('Erro:', error);
        this.error = error.response?.data?.error || 'Erro ao cadastrar. Tente novamente.';
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.login-register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
  padding: 2rem;
  background: linear-gradient(135deg, #f0f2f5 0%, #e8eaef 100%);
}

.form-wrapper {
  background: white;
  padding: 3rem 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(30, 107, 74, 0.1);
  width: 100%;
  max-width: 450px;
  border-top: 4px solid #1e6b4a;
}

h2 {
  color: #1e6b4a;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 1.8rem;
  font-weight: 700;
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.6rem;
  color: #2d3436;
  font-weight: 600;
  font-size: 0.95rem;
}

input,
select {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #d0d8e8;
  border-radius: 6px;
  font-size: 1rem;
  transition: all 0.3s;
  font-family: inherit;
  background: #f8f9fa;
}

input:focus,
select:focus {
  outline: none;
  border-color: #1e6b4a;
  background: white;
  box-shadow: 0 0 0 3px rgba(30, 107, 74, 0.1);
}

.address-info {
  display: block;
  margin-top: 0.6rem;
  color: #1e6b4a;
  font-size: 0.9rem;
  font-weight: 500;
}

.btn-primary {
  width: 100%;
  padding: 0.9rem;
  background: linear-gradient(135deg, #1e6b4a 0%, #2a8f6c 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 1.5rem;
  box-shadow: 0 2px 8px rgba(30, 107, 74, 0.2);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(30, 107, 74, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.switch-form {
  text-align: center;
  margin-top: 1.5rem;
  color: #5f727d;
  font-size: 0.95rem;
}

.switch-form a {
  color: #1e6b4a;
  text-decoration: none;
  font-weight: 700;
  transition: color 0.3s;
}

.switch-form a:hover {
  color: #155c3d;
  text-decoration: underline;
}

.error-message {
  color: #721c24;
  background: #f8d7da;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1.5rem;
  border-left: 4px solid #f5222d;
  font-size: 0.9rem;
}

.success-message {
  color: #155724;
  background: #d4edda;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1.5rem;
  border-left: 4px solid #28a745;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .form-wrapper {
    padding: 2rem;
    max-width: 100%;
  }

  h2 {
    font-size: 1.5rem;
  }
}
</style>
