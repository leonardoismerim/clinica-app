<template>
  <div class="login-register-container">
    <div class="form-wrapper">
      <h2>Login</h2>
      <form @submit.prevent="handleLogin">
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
          <label for="password">Senha:</label>
          <input
            v-model="form.password"
            id="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
      <p class="switch-form">
        Não tem conta?
        <router-link to="/register">Cadastre-se aqui</router-link>
      </p>
      <div v-if="error" class="error-message">{{ error }}</div>
    </div>
  </div>
</template>

<script>
import api from '../utils/api.js';

export default {
  name: 'Login',
  data() {
    return {
      form: {
        email: '',
        password: '',
      },
      loading: false,
      error: '',
    };
  },
  methods: {
    async handleLogin() {
      this.loading = true;
      this.error = '';
      try {
        const response = await api.post('/auth/login', this.form);
        const { token, user } = response.data;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        this.$router.push({ name: 'Dashboard' });
      } catch (error) {
        this.error = error.response?.data?.error || 'Erro ao fazer login';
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
  max-width: 420px;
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

input {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #d0d8e8;
  border-radius: 6px;
  font-size: 1rem;
  transition: all 0.3s;
  background: #f8f9fa;
}

input:focus {
  outline: none;
  border-color: #1e6b4a;
  background: white;
  box-shadow: 0 0 0 3px rgba(30, 107, 74, 0.1);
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
  margin-top: 1rem;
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
