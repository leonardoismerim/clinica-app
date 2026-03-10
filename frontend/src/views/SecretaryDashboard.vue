<template>
  <div class="secretary-dashboard">
    <div class="container">
      <h1>📋 Painel Administrativo</h1>
      <p class="subtitle">Visualize todos os agendamentos da clínica</p>

      <div class="filters">
        <input
          v-model="filterStatus"
          type="select"
          class="filter-select"
          @change="filterAppointments"
        >
          <option value="">Todos os Status</option>
          <option value="agendado">Agendado</option>
          <option value="confirmado">Confirmado</option>
          <option value="cancelado">Cancelado</option>
        </input>
      </div>

      <div v-if="loading" class="loading">Carregando agendamentos...</div>

      <div v-else-if="filteredAppointments.length === 0" class="empty-state">
        <p>Nenhum agendamento encontrado</p>
      </div>

      <div v-else class="appointments-grid">
        <div v-for="appointment in filteredAppointments" :key="appointment._id" class="appointment-card">
          <div class="card-header">
            <h3>{{ appointment.patient.name }}</h3>
            <span :class="['status-badge', appointment.status]">
              {{ formatStatus(appointment.status) }}
            </span>
          </div>

          <div class="card-body">
            <p><strong>📧 Email:</strong> {{ appointment.patient.email }}</p>
            <p><strong>📅 Data:</strong> {{ formatDate(appointment.date) }}</p>
            <p><strong>⏰ Horário:</strong> {{ formatTime(appointment.date) }}</p>

            <div v-if="appointment.patient.address" class="address">
              <p><strong>📍 Endereço:</strong></p>
              <p class="address-text">
                {{ appointment.patient.address.logradouro }}, {{ appointment.patient.address.bairro }}<br/>
                {{ appointment.patient.address.cidade }} - {{ appointment.patient.address.estado }}
              </p>
            </div>

            <div v-if="appointment.notes" class="notes">
              <p><strong>📝 Observações:</strong> {{ appointment.notes }}</p>
            </div>

            <div v-if="appointment.weatherAlert" class="weather-alert">
              ⚠️ {{ appointment.weatherAlert }}
            </div>
          </div>

          <div class="card-footer">
            <button
              v-if="appointment.status !== 'cancelado'"
              @click="cancelAppointment(appointment._id)"
              class="btn-cancel"
            >
              ❌ Cancelar
            </button>
            <button
              v-if="appointment.status === 'agendado'"
              @click="confirmAppointment(appointment._id)"
              class="btn-confirm"
            >
              ✅ Confirmar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../utils/api';

export default {
  name: 'SecretaryDashboard',
  data() {
    return {
      appointments: [],
      filteredAppointments: [],
      filterStatus: '',
      loading: true,
      error: '',
    };
  },
  async mounted() {
    await this.loadAppointments();
  },
  methods: {
    async loadAppointments() {
      try {
        this.loading = true;
        const response = await api.get('/appointments/all/appointments');
        this.appointments = response.data;
        this.filterAppointments();
      } catch (error) {
        this.error = error.response?.data?.error || 'Erro ao carregar agendamentos';
        console.error('Erro:', error);
      } finally {
        this.loading = false;
      }
    },
    filterAppointments() {
      if (this.filterStatus === '') {
        this.filteredAppointments = this.appointments;
      } else {
        this.filteredAppointments = this.appointments.filter(
          (apt) => apt.status === this.filterStatus
        );
      }
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    },
    formatTime(date) {
      return new Date(date).toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });
    },
    formatStatus(status) {
      const statusMap = {
        agendado: 'Agendado',
        confirmado: 'Confirmado',
        cancelado: 'Cancelado',
      };
      return statusMap[status] || status;
    },
    async cancelAppointment(appointmentId) {
      if (!confirm('Tem certeza que deseja cancelar este agendamento?')) {
        return;
      }

      try {
        await api.patch(`/appointments/${appointmentId}/cancel`);
        await this.loadAppointments();
        alert('Agendamento cancelado com sucesso!');
      } catch (error) {
        alert(error.response?.data?.error || 'Erro ao cancelar agendamento');
      }
    },
    async confirmAppointment(appointmentId) {
      try {
        // Endpoint para confirmar (você pode criar ou usar um existente)
        await api.patch(`/appointments/${appointmentId}/confirm`);
        await this.loadAppointments();
        alert('Agendamento confirmado com sucesso!');
      } catch (error) {
        alert(error.response?.data?.error || 'Erro ao confirmar agendamento');
      }
    },
  },
};
</script>

<style scoped>
.secretary-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f2f5 0%, #e8eaef 100%);
  padding: 0;
  margin: -2.5rem -2rem 0 -2rem;
}

.container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

h1 {
  color: #1e6b4a;
  text-align: center;
  font-size: 2.4rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.subtitle {
  color: #5f727d;
  text-align: center;
  font-size: 1.1rem;
  margin-bottom: 2.5rem;
  font-weight: 500;
}

.filters {
  margin-bottom: 2.5rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-select {
  padding: 0.8rem 1.2rem;
  border: 1px solid #d0d8e8;
  border-radius: 6px;
  font-size: 0.95rem;
  background: white;
  color: #2d3436;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  font-weight: 500;
  transition: all 0.3s;
}

.filter-select:hover {
  border-color: #1e6b4a;
  box-shadow: 0 4px 12px rgba(30, 107, 74, 0.1);
}

.loading {
  text-align: center;
  color: #5f727d;
  font-size: 1.2rem;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  margin-top: 2rem;
}

.empty-state {
  text-align: center;
  color: #5f727d;
  font-size: 1.1rem;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  border: 2px dashed #d0d8e8;
  margin-top: 2rem;
}

.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;
}

.appointment-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-left: 5px solid #1e6b4a;
}

.appointment-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 24px rgba(30, 107, 74, 0.15);
}

.card-header {
  background: linear-gradient(135deg, #1e6b4a 0%, #2a8f6c 100%);
  color: white;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.status-badge {
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
  white-space: nowrap;
}

.status-badge.agendado {
  background: rgba(255, 255, 255, 0.3);
  color: white;
}

.status-badge.confirmado {
  background: #d4edda;
  color: #155724;
}

.status-badge.cancelado {
  background: #f8d7da;
  color: #721c24;
}

.card-body {
  padding: 1.8rem;
}

.card-body p {
  margin: 0.8rem 0;
  font-size: 0.95rem;
  color: #2d3436;
  line-height: 1.6;
}

.card-body strong {
  color: #1e6b4a;
  font-weight: 600;
}

.address {
  background: #f0f2f5;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1.2rem;
  border-left: 3px solid #1e6b4a;
}

.address p:first-child {
  margin-top: 0;
}

.address-text {
  font-size: 0.9rem;
  color: #5f727d;
  margin: 0.5rem 0 0 0 !important;
  line-height: 1.5;
}

.notes {
  background: #fff8e1;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1rem;
  border-left: 3px solid #ff9800;
}

.notes p {
  margin: 0 !important;
  color: #b8860b;
  font-weight: 500;
}

.weather-alert {
  background: #fff8e1;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1rem;
  color: #b8860b;
  font-weight: 600;
  border-left: 3px solid #ff9800;
}

.card-footer {
  padding: 1.2rem;
  border-top: 1px solid #e0e6ed;
  display: flex;
  gap: 0.8rem;
}

.btn-cancel,
.btn-confirm {
  flex: 1;
  padding: 0.7rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.btn-cancel {
  background: #e8696f;
  color: white;
}

.btn-cancel:hover {
  background: #d84753;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(232, 105, 111, 0.3);
}

.btn-confirm {
  background: #4caf50;
  color: white;
}

.btn-confirm:hover {
  background: #388e3c;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

@media (max-width: 768px) {
  .container {
    padding: 1.5rem;
  }

  h1 {
    font-size: 1.8rem;
  }

  .appointments-grid {
    grid-template-columns: 1fr;
  }
}
</style>
