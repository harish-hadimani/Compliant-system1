const {
  Announcement,
  TimetableEntry,
  AttendanceRecord,
  LmsMaterial,
  TransportRoute,
  Assessment,
  FeeRecord,
  Feedback,
  Circular,
  Mentor,
  LeaveRequest,
  CalendarEvent,
} = require('../models/featureModels');

const ensureSampleData = async (Model, sampleData) => {
  const count = await Model.countDocuments();
  if (count === 0) {
    await Model.insertMany(sampleData);
  }
};

exports.getAcademicCalendar = async (req, res) => {
  const sampleEvents = [
    { title: 'Semester Orientation', date: new Date('2026-08-26'), description: 'Welcome session and campus tour.', eventType: 'orientation' },
    { title: 'Diwali Break', date: new Date('2026-10-12'), description: 'Campus closed for Diwali celebrations.', eventType: 'holiday' },
    { title: 'Midterm Exams', date: new Date('2026-10-15'), description: 'Midterm exam week begins.', eventType: 'exam' },
    { title: 'Project Submission', date: new Date('2026-11-08'), description: 'Deadline for project deliverables.', eventType: 'deadline' },
    { title: 'Semester End', date: new Date('2026-12-18'), description: 'Last day of classes before winter break.', eventType: 'deadline' },
  ];

  await ensureSampleData(CalendarEvent, sampleEvents);
  const events = await CalendarEvent.find().sort({ date: 1 });
  res.json(events);
};

exports.getTimeTable = async (req, res) => {
  const sampleItems = [
    { day: 'Monday', course: 'Data Structures', instructor: 'Dr. Mehta', startTime: '09:00 AM', endTime: '10:30 AM', location: 'Room 102' },
    { day: 'Monday', course: 'Discrete Mathematics', instructor: 'Prof. Singh', startTime: '11:00 AM', endTime: '12:30 PM', location: 'Room 204' },
    { day: 'Wednesday', course: 'Operating Systems', instructor: 'Dr. Rao', startTime: '09:00 AM', endTime: '10:30 AM', location: 'Lab 1' },
    { day: 'Friday', course: 'Database Systems', instructor: 'Prof. Das', startTime: '02:00 PM', endTime: '03:30 PM', location: 'Room 301' },
  ];

  await ensureSampleData(TimetableEntry, sampleItems);
  const timetable = await TimetableEntry.find().sort({ day: 1, startTime: 1 });
  res.json(timetable);
};

exports.getAttendance = async (req, res) => {
  const sampleRecords = [
    { studentName: 'Ananya Sharma', subject: 'Data Structures', date: new Date('2026-10-04'), status: 'Present', percentage: 96 },
    { studentName: 'Ananya Sharma', subject: 'Operating Systems', date: new Date('2026-10-05'), status: 'Absent', percentage: 87 },
    { studentName: 'Ananya Sharma', subject: 'Database Systems', date: new Date('2026-10-06'), status: 'Present', percentage: 94 },
  ];

  await ensureSampleData(AttendanceRecord, sampleRecords);
  const attendance = await AttendanceRecord.find().sort({ date: -1 });
  res.json(attendance);
};

exports.getLMS = async (req, res) => {
  const sampleMaterials = [
    { title: 'Lecture 8 Notes', course: 'Data Structures', type: 'Notes', dueDate: new Date('2026-10-10'), link: 'https://example.com/lecture-8', description: 'Heap and priority queues' },
    { title: 'Assignment 3', course: 'Operating Systems', type: 'Assignment', dueDate: new Date('2026-10-14'), link: 'https://example.com/os-assignment', description: 'Process scheduling simulation' },
    { title: 'Project Brief', course: 'Software Engineering', type: 'Project', dueDate: new Date('2026-11-08'), link: 'https://example.com/se-project', description: 'Team-based mobile app design' },
  ];

  await ensureSampleData(LmsMaterial, sampleMaterials);
  const materials = await LmsMaterial.find().sort({ dueDate: 1 });
  res.json(materials);
};

exports.getAnnouncements = async (req, res) => {
  const sampleAnnouncements = [
    { title: 'Cultural Fest Registration', summary: 'Register for the upcoming cultural festival by Oct 7.', category: 'Events', publishedAt: new Date('2026-09-28'), documentLink: '' },
    { title: 'Library Hours', summary: 'New library hours apply during exam week.', category: 'Campus', publishedAt: new Date('2026-10-01'), documentLink: '' },
  ];

  await ensureSampleData(Announcement, sampleAnnouncements);
  const announcements = await Announcement.find().sort({ publishedAt: -1 });
  res.json(announcements);
};

exports.getTransport = async (req, res) => {
  const sampleRoutes = [
    { routeName: 'North Campus Loop', vehicleNumber: 'TN-01-AB-1234', pickupPoints: ['Main Gate', 'Library', 'Hostel 5'], departureTime: '07:00 AM', arrivalTime: '08:15 AM', status: 'On time' },
    { routeName: 'Downtown Express', vehicleNumber: 'TN-01-CD-5678', pickupPoints: ['City Junction', 'Mall Stop', 'College Gate'], departureTime: '08:30 AM', arrivalTime: '09:45 AM', status: 'Delayed' },
  ];

  await ensureSampleData(TransportRoute, sampleRoutes);
  const routes = await TransportRoute.find();
  res.json(routes);
};

exports.getAssessments = async (req, res) => {
  const sampleAssessments = [
    { title: 'Quiz 2', course: 'Data Structures', type: 'Quiz', dueDate: new Date('2026-10-12'), totalMarks: 20, obtainedMarks: 18, status: 'Completed' },
    { title: 'Midterm Exam', course: 'Operating Systems', type: 'Exam', dueDate: new Date('2026-10-20'), totalMarks: 100, obtainedMarks: 0, status: 'Pending' },
  ];

  await ensureSampleData(Assessment, sampleAssessments);
  const assessments = await Assessment.find().sort({ dueDate: 1 });
  res.json(assessments);
};

exports.getFees = async (req, res) => {
  const sampleFees = [
    { term: 'Autumn 2026', totalAmount: 45000, paidAmount: 30000, dueDate: new Date('2026-10-20'), status: 'Partial' },
    { term: 'Winter 2027', totalAmount: 42000, paidAmount: 0, dueDate: new Date('2027-01-15'), status: 'Pending' },
  ];

  await ensureSampleData(FeeRecord, sampleFees);
  const fees = await FeeRecord.find().sort({ dueDate: 1 });
  res.json(fees);
};

exports.getFeedback = async (req, res) => {
  const sampleFeedback = [
    { category: 'Classroom', message: 'Projector in lab 3 is not working.', submittedBy: 'Ananya Sharma', submittedAt: new Date('2026-10-04'), status: 'Open', response: '' },
    { category: 'Cafeteria', message: 'Need more vegetarian meal options.', submittedBy: 'Rohan Gupta', submittedAt: new Date('2026-10-03'), status: 'In review', response: 'We are evaluating menu improvements.' },
  ];

  await ensureSampleData(Feedback, sampleFeedback);
  const feedback = await Feedback.find().sort({ submittedAt: -1 });
  res.json(feedback);
};

exports.getCirculars = async (req, res) => {
  const sampleCirculars = [
    { title: 'Exam Conduct Guidelines', summary: 'Read the updated rules and reporting details for the upcoming exams.', publishedAt: new Date('2026-10-05'), documentLink: '' },
    { title: 'Hostel Safety Audit', summary: 'Safety inspection will take place in the hostel block from Oct 12-14.', publishedAt: new Date('2026-10-01'), documentLink: '' },
  ];

  await ensureSampleData(Circular, sampleCirculars);
  const circulars = await Circular.find().sort({ publishedAt: -1 });
  res.json(circulars);
};

exports.getMentors = async (req, res) => {
  const sampleMentors = [
    { name: 'Dr. Priya Rao', department: 'Computer Science', email: 'priya.rao@college.edu', officeHours: 'Mon/Wed 10:00 AM - 12:00 PM', topics: ['Career planning', 'Project guidance'] },
    { name: 'Mr. Arun Patel', department: 'Mathematics', email: 'arun.patel@college.edu', officeHours: 'Tue/Thu 02:00 PM - 04:00 PM', topics: ['Course selection', 'Academic mentoring'] },
  ];

  await ensureSampleData(Mentor, sampleMentors);
  const mentors = await Mentor.find();
  res.json(mentors);
};

exports.getLeaveRequests = async (req, res) => {
  const sampleLeaveRequests = [
    { applicant: 'Ananya Sharma', leaveType: 'Hostel Leave', startDate: new Date('2026-10-14'), endDate: new Date('2026-10-16'), reason: 'Family event', status: 'Approved', submittedAt: new Date('2026-10-03') },
    { applicant: 'Rohan Gupta', leaveType: 'Gate Pass', startDate: new Date('2026-10-12'), endDate: new Date('2026-10-12'), reason: 'Medical appointment', status: 'Pending', submittedAt: new Date('2026-10-04') },
  ];

  await ensureSampleData(LeaveRequest, sampleLeaveRequests);
  const leaveRequests = await LeaveRequest.find().sort({ submittedAt: -1 });
  res.json(leaveRequests);
};
