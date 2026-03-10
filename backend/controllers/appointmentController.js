const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { getWeatherForecast } = require('../utils/weatherService');
const {
  sendAppointmentConfirmation,
  sendCancellationNotice,
} = require('../utils/emailService');

exports.createAppointment = async (req, res) => {
  try {
    const { date, notes } = req.body;
    const patientId = req.user.id;

    // Verificar se horário está disponível
    const existing = await Appointment.findOne({
      date: new Date(date),
      status: { $ne: 'cancelado' },
    });
    if (existing) {
      return res.status(400).json({ error: 'Horário indisponível' });
    }

    // Buscar endereço do paciente para coordenadas
    const patient = await User.findById(patientId);
    if (!patient || !patient.address) {
      return res
        .status(400)
        .json({ error: 'Complete seu endereço para agendar consultas' });
    }

    // Simular coordenadas (em produção, use geocoding API)
    const coords = getCoordinatesFromAddress(patient.address);

    let weatherAlert = null;
    try {
      const weather = await getWeatherForecast(coords.lat, coords.lon, date);
      if (weather.will_rain) {
        weatherAlert = `Atenção: Previsão de chuva no dia da consulta (${weather.description})`;
      }
    } catch (error) {
      console.warn('Erro ao buscar previsão:', error.message);
    }

    const appointment = await Appointment.create({
      patient: patientId,
      date,
      notes,
      weatherAlert,
    });

    // Enviar email de confirmação
    try {
      await sendAppointmentConfirmation(
        patient.email,
        patient.name,
        date,
        notes
      );
    } catch (emailError) {
      console.warn('Falha ao enviar email:', emailError.message);
      // Não bloqueia a criação do agendamento se o email falhar
    }

    res.status(201).json({
      appointment,
      weatherAlert,
    });
  } catch (error) {
    console.error('Erro ao criar agendamento:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Função auxiliar para coordenadas (simplificada)
function getCoordinatesFromAddress(address) {
  // Coordenadas aproximadas de algumas cidades brasileiras
  const coordsMap = {
    'São Paulo': { lat: -23.5505, lon: -46.6333 },
    'Rio de Janeiro': { lat: -22.9068, lon: -43.1729 },
    'Belo Horizonte': { lat: -19.9191, lon: -43.9386 },
    Brasília: { lat: -15.7942, lon: -47.8822 },
    Salvador: { lat: -12.9714, lon: -38.5014 },
    Curitiba: { lat: -25.4284, lon: -49.2733 },
    'Porto Alegre': { lat: -30.0346, lon: -51.2177 },
  };

  return coordsMap[address.cidade] || { lat: -23.5505, lon: -46.6333 }; // São Paulo como padrão
}

exports.getAppointments = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    let query = {};
    if (role === 'paciente') {
      query.patient = userId;
    }

    const appointments = await Appointment.find(query)
      .populate('patient', 'name email')
      .sort({ date: 1 });
      
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Listar TODOS os agendamentos (apenas secretários)
exports.getAllAppointments = async (req, res) => {
  try {
    // Verificar se é secretário
    if (req.user.role !== 'secretario') {
      return res
        .status(403)
        .json({ error: 'Acesso negado. Apenas secretários podem acessar.' });
    }

    const appointments = await Appointment.find()
      .populate('patient', 'name email address')
      .sort({ date: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Cancelar agendamento
exports.cancelAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const userId = req.user.id;
    const role = req.user.role;

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ error: 'Agendamento não encontrado' });
    }

    // Paciente só pode cancelar seus próprios agendamentos
    // Secretário pode cancelar qualquer um
    if (role === 'paciente' && appointment.patient.toString() !== userId) {
      return res.status(403).json({ error: 'Acesso negado' });
    }

    // Não allow cancelar agendamentos já realizados ou cancelados
    if (appointment.status === 'cancelado') {
      return res.status(400).json({ error: 'Este agendamento já foi cancelado' });
    }

    appointment.status = 'cancelado';
    await appointment.save();

    // Enviar email de cancelamento
    try {
      const patient = await User.findById(appointment.patient);
      if (patient) {
        await sendCancellationNotice(patient.email, patient.name, appointment.date);
      }
    } catch (emailError) {
      console.warn('Falha ao enviar email de cancelamento:', emailError.message);
    }

    res.json({
      message: 'Agendamento cancelado com sucesso',
      appointment,
    });
  } catch (error) {
    console.error('Erro ao cancelar agendamento:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Confirmar agendamento (apenas secretários)
exports.confirmAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    // Apenas secretários podem confirmar
    if (req.user.role !== 'secretario') {
      return res
        .status(403)
        .json({ error: 'Acesso negado. Apenas secretários podem confirmar.' });
    }

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ error: 'Agendamento não encontrado' });
    }

    if (appointment.status === 'confirmado') {
      return res.status(400).json({ error: 'Este agendamento já foi confirmado' });
    }

    appointment.status = 'confirmado';
    await appointment.save();

    res.json({
      message: 'Agendamento confirmado com sucesso',
      appointment,
    });
  } catch (error) {
    console.error('Erro ao confirmar agendamento:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};
