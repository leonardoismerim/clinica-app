const axios = require('axios');

// First login
axios
  .post('http://localhost:5000/api/auth/login', {
    email: 'maria.sec@clinic.com',
    password: 'secret123',
  })
  .then((res) => {
    const token = res.data.token;
    console.log('✅ Login bem-sucedido!');
    console.log('Token:', token.substring(0, 50) + '...');

    // Then test getAllAppointments
    return axios.get(
      'http://localhost:5000/api/appointments/all/appointments',
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
  })
  .then((res) => {
    console.log('\n✅ Painel secretário funcionando!');
    console.log('Agendamentos encontrados:', res.data.length);
    res.data.forEach((apt) => {
      console.log(
        `  - ${apt.patient.name}: ${new Date(apt.date).toLocaleDateString('pt-BR')}`,
      );
    });
  })
  .catch((e) => console.error('❌ Erro:', e.response?.data || e.message));
