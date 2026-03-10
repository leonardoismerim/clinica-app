<template>
  <div class="appointment-form-container">
    <div class="form-wrapper">
      <h2>Agendar Consulta</h2>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="date">Data e Hora:</label>
          <input v-model="form.date" id="date" type="datetime-local" required />
          <small>Selecione uma data e hora disponível</small>
        </div>

        <div class="form-group">
          <label for="notes">Observações:</label>
          <textarea
            v-model="form.notes"
            id="notes"
            placeholder="Digite observações sobre a consulta (opcional)"
            rows="4"
          ></textarea>
        </div>

        <div class="button-group">
          <button type="submit" class="btn-primary" :disabled="loading">
            {{ loading ? 'Agendando...' : 'Agendar' }}
          </button>
          <router-link to="/dashboard" class="btn-secondary">
            Voltar
          </router-link>
        </div>
      </form>

      <div v-if="error" class="error-message">{{ error }}</div>
      <div v-if="success" class="success-message">
        {{ success }}
        <router-link to="/dashboard" class="link"
          >Voltar para agendamentos</router-link
        >
      </div>

      <div class="info-box">
        <h3>ℹ️ Informações Importantes</h3>
        <ul>
          <li>Escolha uma data futura para sua consulta</li>
          <li>Se houver previsão de chuva, você receberá um alerta</li>
          <li>Confirme sua presença antes da data agendada</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../utils/api.js';

export default {
  name: 'AppointmentForm',
  data() {
    return {
      form: {
        date: '',
        notes: '',
      },
      loading: false,
      error: '',
      success: '',
    };
  },
  mounted() {
    // Pré-preenche com data/hora mínima (próximas 24 horas)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.form.date = tomorrow.toISOString().slice(0, 16);
  },
  methods: {
    async handleSubmit() {
      this.loading = true;
      this.error = '';
      this.success = '';

      try {
        const appointmentData = {
          date: new Date(this.form.date).toISOString(),
          notes: this.form.notes,
        };

        await api.post('/appointments', appointmentData);
        this.success = '✅ Consulta agendada com sucesso!';

        setTimeout(() => {
          this.$router.push({ name: 'Dashboard' });
        }, 2000);
      } catch (error) {
        this.error = error.response?.data?.error || 'Erro ao agendar consulta';
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.appointment-form-container {
  display: flex;
  justify-content: center;
  padding: 2rem;
  min-height: 70vh;
  background: linear-gradient(135deg, #f0f2f5 0%, #e8eaef 100%);
}

.form-wrapper {
  background: white;
  padding: 3rem 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(30, 107, 74, 0.1);
  width: 100%;
  max-width: 550px;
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
  margin-bottom: 1.8rem;
}

label {
  display: block;
  margin-bottom: 0.6rem;
  color: #2d3436;
  font-weight: 600;
  font-size: 0.95rem;
}

input,
textarea {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #d0d8e8;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s;
  background: #f8f9fa;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #1e6b4a;
  background: white;
  box-shadow: 0 0 0 3px rgba(30, 107, 74, 0.1);
}

textarea {
  resize: vertical;
  min-height: 100px;
}

small {
  display: block;
  color: #5f727d;
  margin-top: 0.5rem;
  font-size: 0.85rem;
  font-weight: 500;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn-primary,
.btn-secondary {
  flex: 1;
  padding: 0.9rem;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  display: block;
  text-align: center;
  font-size: 0.95rem;
}

.btn-primary {
  background: linear-gradient(135deg, #1e6b4a 0%, #2a8f6c 100%);
  color: white;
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

.btn-secondary {
  background: #e0e6ed;
  color: #2d3436;
}

.btn-secondary:hover {
  background: #d0d8e8;
  transform: translateY(-3px);
}

.error-message {
  color: #721c24;
  background: #f8d7da;
  padding: 1.2rem;
  border-radius: 6px;
  margin-top: 1.5rem;
  border-left: 4px solid #f5222d;
  font-size: 0.95rem;
}

.success-message {
  color: #155724;
  background: #d4edda;
  padding: 1.2rem;
  border-radius: 6px;
  margin-top: 1.5rem;
  border-left: 4px solid #28a745;
  font-size: 0.95rem;
}

.success-message .link {
  display: inline-block;
  color: #155724;
  text-decoration: underline;
  font-weight: 700;
  margin-top: 0.8rem;
  cursor: pointer;
  transition: color 0.3s;
}

.success-message .link:hover {
  color: #0d3818;
}

.info-box {
  background: linear-gradient(135deg, #e8f5e9 0%, #f1f8f6 100%);
  border-left: 4px solid #1e6b4a;
  padding: 1.5rem;
  border-radius: 6px;
  margin-top: 2.5rem;
}

.info-box h3 {
  color: #1e6b4a;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 700;
}

.info-box ul {
  margin-left: 1.5rem;
  color: #5f727d;
}

.info-box li {
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .form-wrapper {
    padding: 2rem;
    max-width: 100%;
  }

  h2 {
    font-size: 1.5rem;
  }

  .button-group {
    flex-direction: column;
  }
}
</style>
