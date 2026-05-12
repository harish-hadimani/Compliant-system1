const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getAcademicCalendar,
  getTimeTable,
  getAttendance,
  getLMS,
  getAnnouncements,
  getTransport,
  getAssessments,
  getFees,
  getFeedback,
  getCirculars,
  getMentors,
  getLeaveRequests,
} = require('../controllers/featureController');

router.get('/academic-calendar', auth, getAcademicCalendar);
router.get('/timetable', auth, getTimeTable);
router.get('/attendance', auth, getAttendance);
router.get('/lms', auth, getLMS);
router.get('/announcements', auth, getAnnouncements);
router.get('/transport', auth, getTransport);
router.get('/assessments', auth, getAssessments);
router.get('/fees', auth, getFees);
router.get('/feedback', auth, getFeedback);
router.get('/circulars', auth, getCirculars);
router.get('/mentors', auth, getMentors);
router.get('/leave-requests', auth, getLeaveRequests);

module.exports = router;
