const router = require('express').Router();
const {
  createAppointment,
  getAppointments,
  getAllAppointments,
  cancelAppointment,
  confirmAppointment,
} = require('../controllers/appointmentController');
const auth = require('../middleware/auth');

router.post('/', auth, createAppointment);
router.get('/', auth, getAppointments);
router.get('/all/appointments', auth, getAllAppointments);
router.patch('/:appointmentId/cancel', auth, cancelAppointment);
router.patch('/:appointmentId/confirm', auth, confirmAppointment);

module.exports = router;
