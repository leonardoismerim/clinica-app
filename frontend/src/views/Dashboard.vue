<template>
  <div class="dashboard">
    <h2>Painel de Agendamentos</h2>

    <div class="user-info">
      <p v-if="user">
        Bem-vindo, <strong>{{ user.name }}</strong> ({{
          user.role === 'paciente' ? 'Paciente' : 'Secretário'
        }})
      </p>
    </div>

    <div class="actions">
      <router-link to="/appointment" class="btn-primary">
        + Novo Agendamento
      </router-link>
    </div>

    <div class="appointments-section">
      <h3>Seus Agendamentos</h3>

      <div v-if="loading" class="loading">Carregando...</div>

      <div v-else-if="appointments.length === 0" class="empty-state">
        <p>Nenhum agendamento encontrado.</p>
        <router-link to="/appointment" class="btn-secondary"
          >Agendar primeira consulta</router-link
        >
      </div>

      <div v-else class="appointments-grid">
        <div
          v-for="apt in appointments"
          :key="apt._id"
          class="appointment-card"
        >
          <div class="apt-date">
            <strong>{{ formatDate(apt.date) }}</strong>
          </div>
          <div class="apt-time">
            {{ formatTime(apt.date) }}
          </div>
          <div class="apt-status">
            <span :class="['status-badge', `status-${apt.status}`]">
              {{ statusLabel(apt.status) }}
            </span>
          </div>
          <div v-if="apt.notes" class="apt-notes">
            <strong>Observações:</strong> {{ apt.notes }}
          </div>
          <div v-if="apt.weatherAlert" class="apt-weather">
            <strong>⚠️ Alerta:</strong> {{ apt.weatherAlert }}
          </div>
          <div v-if="user && user.role === 'secretario'" class="apt-patient">
            <strong>Paciente:</strong> {{ apt.patient?.name || 'Desconhecido' }}
          </div>
          <div v-if="apt.status !== 'cancelado'" class="apt-actions">
            <button @click="cancelAppointment(apt._id)" class="btn-cancel-apt">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script>
import api from '../utils/api.js';

export default {
  name: 'Dashboard',
  data() {
    return {
      appointments: [],
      user: null,
      loading: true,
      error: '',
    };
  },
  mounted() {
    this.user = JSON.parse(localStorage.getItem('user'));
    this.loadAppointments();
  },
  methods: {
    async loadAppointments() {
      try {
        const response = await api.get('/appointments');
        this.appointments = response.data;
      } catch (error) {
        this.error =
          error.response?.data?.error || 'Erro ao carregar agendamentos';
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    },
    formatTime(dateString) {
      const date = new Date(dateString);
      return date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });
    },
    statusLabel(status) {
      const labels = {
        agendado: 'Agendado',
        confirmado: 'Confirmado',
        cancelado: 'Cancelado',
      };
      return labels[status] || status;
    },
    async cancelAppointment(appointmentId) {
      if (!confirm('Tem certeza que deseja cancelar este agendamento?')) {
        return;
      }

      try {
        await api.patch(`/appointments/${appointmentId}/cancel`);
        alert('Agendamento cancelado com sucesso!');
        await this.loadAppointments();
      } catch (error) {
        alert(error.response?.data?.error || 'Erro ao cancelar agendamento');
      }
    },
    async createAppointment(appointmentData) {
      try {
        const response = await api.post('/appointments', appointmentData);
        alert('Agendamento criado com sucesso!');
        // Redirecionar ou atualizar a lista
      } catch (error) {
        alert(error.response?.data?.error || 'Erro ao criar agendamento');
      }
    },
  },
};
</script>

<style scoped>
.dashboard {
  max-width: 1100px;
  margin: 0 auto;
}

h2 {
  color: #1e6b4a;
  margin-bottom: 2rem;
  font-size: 2rem;
  font-weight: 700;
}

.user-info {
  background: linear-gradient(135deg, #e8f5e9 0%, #f1f8f6 100%);
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #1e6b4a;
  box-shadow: 0 2px 8px rgba(30, 107, 74, 0.08);
}

.user-info p {
  color: #2d3436;
  font-size: 1.05rem;
}

.user-info strong {
  color: #1e6b4a;
}

.actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  padding: 0.8rem 1.6rem;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-block;
  font-size: 0.95rem;
}

.btn-primary {
  background: linear-gradient(135deg, #1e6b4a 0%, #2a8f6c 100%);
  color: white;
  box-shadow: 0 2px 8px rgba(30, 107, 74, 0.2);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(30, 107, 74, 0.3);
}

.btn-secondary {
  background: #e0e6ed;
  color: #2d3436;
}

.btn-secondary:hover {
  background: #d0d8e8;
  transform: translateY(-3px);
}

.appointments-section {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.appointments-section h3 {
  color: #1e6b4a;
  margin-bottom: 2rem;
  font-size: 1.4rem;
  font-weight: 700;
}

.loading,
.empty-state {
  text-align: center;
  padding: 3rem 2rem;
  color: #7f8c8d;
  font-size: 1.1rem;
}

.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.appointment-card {
  background: #f8f9fa;
  border-left: 5px solid #1e6b4a;
  padding: 1.8rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  border: 1px solid #e0e6ed;
}

.appointment-card:hover {
  box-shadow: 0 8px 20px rgba(30, 107, 74, 0.12);
  transform: translateY(-4px);
  background: #fafbfc;
}

.apt-date {
  font-size: 1.15rem;
  color: #1e6b4a;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.apt-time {
  color: #5f727d;
  font-size: 0.95rem;
  margin-bottom: 1.2rem;
}

.apt-status {
  margin-bottom: 1.2rem;
}

.status-badge {
  display: inline-block;
  padding: 0.35rem 0.9rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
}

.status-agendado {
  background: #cfe9ff;
  color: #0c5aa0;
}

.status-confirmado {
  background: #d4edda;
  color: #155724;
}

.status-cancelado {
  background: #f8d7da;
  color: #721c24;
}

.apt-notes,
.apt-weather,
.apt-patient {
  margin-top: 1.2rem;
  font-size: 0.9rem;
  color: #5f727d;
  line-height: 1.6;
}

.apt-notes strong,
.apt-weather strong,
.apt-patient strong {
  color: #2d3436;
}

.apt-weather {
  background: #fff8e1;
  padding: 1rem;
  border-radius: 6px;
  color: #b8860b;
  border-left: 3px solid #ff9800;
}

.apt-actions {
  margin-top: 1.5rem;
  display: flex;
  gap: 0.8rem;
}

.btn-cancel-apt {
  flex: 1;
  padding: 0.7rem 1.2rem;
  background: #e8696f;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.btn-cancel-apt:hover {
  background: #d84753;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(232, 105, 111, 0.3);
}

.error-message {
  color: #2d3436;
  background: #f0f2f5;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 2rem;
  border-left: 4px solid #f5222d;
}

@media (max-width: 768px) {
  .appointments-grid {
    grid-template-columns: 1fr;
  }
}
</style>
