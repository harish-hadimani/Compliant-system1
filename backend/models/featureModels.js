const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: String,
  summary: String,
  category: String,
  publishedAt: Date,
  documentLink: String,
}, { timestamps: true });

const timetableEntrySchema = new mongoose.Schema({
  day: String,
  course: String,
  instructor: String,
  startTime: String,
  endTime: String,
  location: String,
});

const attendanceRecordSchema = new mongoose.Schema({
  studentName: String,
  subject: String,
  date: Date,
  status: String,
  percentage: Number,
});

const lmsMaterialSchema = new mongoose.Schema({
  title: String,
  course: String,
  type: String,
  dueDate: Date,
  link: String,
  description: String,
});

const transportRouteSchema = new mongoose.Schema({
  routeName: String,
  vehicleNumber: String,
  pickupPoints: [String],
  departureTime: String,
  arrivalTime: String,
  status: String,
});

const assessmentSchema = new mongoose.Schema({
  title: String,
  course: String,
  type: String,
  dueDate: Date,
  totalMarks: Number,
  obtainedMarks: Number,
  status: String,
});

const feeRecordSchema = new mongoose.Schema({
  term: String,
  totalAmount: Number,
  paidAmount: Number,
  dueDate: Date,
  status: String,
});

const feedbackSchema = new mongoose.Schema({
  category: String,
  message: String,
  submittedBy: String,
  submittedAt: Date,
  status: String,
  response: String,
});

const circularSchema = new mongoose.Schema({
  title: String,
  summary: String,
  publishedAt: Date,
  documentLink: String,
});

const mentorSchema = new mongoose.Schema({
  name: String,
  department: String,
  email: String,
  officeHours: String,
  topics: [String],
});

const leaveRequestSchema = new mongoose.Schema({
  applicant: String,
  leaveType: String,
  startDate: Date,
  endDate: Date,
  reason: String,
  status: String,
  submittedAt: Date,
});

const calendarEventSchema = new mongoose.Schema({
  title: String,
  date: Date,
  description: String,
  eventType: String,
});

module.exports = {
  Announcement: mongoose.model('Announcement', announcementSchema),
  TimetableEntry: mongoose.model('TimetableEntry', timetableEntrySchema),
  AttendanceRecord: mongoose.model('AttendanceRecord', attendanceRecordSchema),
  LmsMaterial: mongoose.model('LmsMaterial', lmsMaterialSchema),
  TransportRoute: mongoose.model('TransportRoute', transportRouteSchema),
  Assessment: mongoose.model('Assessment', assessmentSchema),
  FeeRecord: mongoose.model('FeeRecord', feeRecordSchema),
  Feedback: mongoose.model('Feedback', feedbackSchema),
  Circular: mongoose.model('Circular', circularSchema),
  Mentor: mongoose.model('Mentor', mentorSchema),
  LeaveRequest: mongoose.model('LeaveRequest', leaveRequestSchema),
  CalendarEvent: mongoose.model('CalendarEvent', calendarEventSchema),
};
