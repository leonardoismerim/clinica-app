<template>
  <div id="app" class="app-container">
    <header class="navbar">
      <h1>Clínica - Sistema de Agendamento</h1>
      <nav v-if="isAuth">
        <button v-if="isSecretary" @click="goToSecretary" class="btn-nav">
          📋 Painel Admin
        </button>
        <button @click="goToDashboard" class="btn-nav">
          📅 Meus Agendamentos
        </button>
        <button @click="logout" class="btn-logout">Sair</button>
      </nav>
    </header>
    <main>
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    isAuth() {
      return !!localStorage.getItem('token');
    },
    isSecretary() {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return user.role === 'secretario';
    },
  },
  methods: {
    logout() {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.$router.push({ name: 'Login' });
    },
    goToDashboard() {
      this.$router.push({ name: 'Dashboard' });
    },
    goToSecretary() {
      this.$router.push({ name: 'SecretaryDashboard' });
    },
  },
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
  background-color: #f0f2f5;
  color: #2d3436;
}

.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f0f2f5;
}

.navbar {
  background: linear-gradient(90deg, #1e6b4a 0%, #2a8f6c 100%);
  color: white;
  padding: 1.2rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(30, 107, 74, 0.15);
  border-bottom: 3px solid #155c3d;
}

.navbar h1 {
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.navbar nav {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.btn-nav,
.btn-logout {
  border: none;
  padding: 0.65rem 1.2rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.btn-nav {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.btn-nav:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-logout {
  background: white;
  color: #1e6b4a;
}

.btn-logout:hover {
  background: #e8f5e9;
  box-shadow: 0 4px 12px rgba(30, 107, 74, 0.15);
  transform: translateY(-2px);
}

main {
  flex: 1;
  padding: 2.5rem 2rem;
  max-width: 1300px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .navbar h1 {
    font-size: 1.2rem;
  }

  main {
    padding: 1rem;
  }
}
</style>
