const nodemailer = require('nodemailer');

// Configuração do transporte de email
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Enviar confirmação de agendamento
const sendAppointmentConfirmation = async (
  email,
  patientName,
  appointmentDate,
  notes,
) => {
  try {
    const date = new Date(appointmentDate);
    const formattedDate = date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const formattedTime = date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: '✅ Agendamento Confirmado - Clínica Médica',
      html: `
        <h2>Agendamento Confirmado!</h2>
        <p>Olá <strong>${patientName}</strong>,</p>
        <p>Sua consulta foi agendada com sucesso.</p>
        
        <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>📅 Data:</strong> ${formattedDate}</p>
          <p><strong>⏰ Horário:</strong> ${formattedTime}</p>
          ${notes ? `<p><strong>📝 Observações:</strong> ${notes}</p>` : ''}
        </div>
        
        <p>Por favor, confirme sua presença 24 horas antes da consulta.</p>
        <p>Dúvidas? Contate a recepção.</p>
        <br/>
        <p>Atenciosamente,<br/>Clínica Médica</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email de confirmação enviado para ${email}`);
  } catch (error) {
    console.error('Erro ao enviar email de confirmação:', error);
    throw error;
  }
};

// Enviar aviso de cancelamento
const sendCancellationNotice = async (email, patientName, appointmentDate) => {
  try {
    const date = new Date(appointmentDate);
    const formattedDate = date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: '❌ Agendamento Cancelado - Clínica Médica',
      html: `
        <h2>Agendamento Cancelado</h2>
        <p>Olá <strong>${patientName}</strong>,</p>
        <p>Informamos que seu agendamento para <strong>${formattedDate}</strong> foi cancelado.</p>
        <p>Se desejar, você pode agendar uma nova consulta em nosso sistema.</p>
        <br/>
        <p>Atenciosamente,<br/>Clínica Médica</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email de cancelamento enviado para ${email}`);
  } catch (error) {
    console.error('Erro ao enviar email de cancelamento:', error);
    throw error;
  }
};

// Enviar lembrete de consulta (24 horas antes)
const sendAppointmentReminder = async (email, patientName, appointmentDate) => {
  try {
    const date = new Date(appointmentDate);
    const formattedTime = date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: '🔔 Lembrete de Consulta - Clínica Médica',
      html: `
        <h2>Lembrete de Consulta</h2>
        <p>Olá <strong>${patientName}</strong>,</p>
        <p>Este é um lembrete de que sua consulta acontece <strong>amanhã</strong> às <strong>${formattedTime}</strong>.</p>
        <p>Por favor, compareça com antecedência de 10 minutos.</p>
        <p>Trazer documentos: CPF, RG e cartão do convênio (se aplicável).</p>
        <br/>
        <p>Atenciosamente,<br/>Clínica Médica</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email de lembrete enviado para ${email}`);
  } catch (error) {
    console.error('Erro ao enviar email de lembrete:', error);
    throw error;
  }
};

module.exports = {
  sendAppointmentConfirmation,
  sendCancellationNotice,
  sendAppointmentReminder,
};
