const Complaint = require('../models/Complaint');
const Notification = require('../models/Notification');
const User = require('../models/User');

exports.getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate('submittedBy', 'name email').populate('assignedTo', 'name email');
    res.json(complaints);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('submittedBy', 'name email').populate('assignedTo', 'name email');
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    res.json(complaint);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.createComplaint = async (req, res) => {
  try {
    const { title, description, category, priority, location } = req.body;
    const userId = req.user?.id || req.user?.user?.id;

    const complaintData = {
      title,
      description,
      category,
      priority,
      location,
      submittedBy: userId,
    };

    if (req.files && req.files.length > 0) {
      complaintData.attachments = req.files.map((file) => `/uploads/complaint-images/${file.filename}`);
    }

    const complaint = new Complaint(complaintData);
    await complaint.save();

    // Create a notification for all staff members on new complaint submission
    const staffMembers = await User.find({ role: 'staff' });
    if (staffMembers.length > 0) {
      await Promise.all(
        staffMembers.map((staff) =>
          Notification.create({
            recipient: staff._id,
            complaint: complaint._id,
            type: 'new_complaint',
            title: 'New Complaint Submitted',
            message: `A new ${category} complaint has been submitted: ${title}`,
          })
        )
      );
    }

    res.json(complaint);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateComplaint = async (req, res) => {
  try {
    const { status, assignedTo } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (status) complaint.status = status;
    if (assignedTo) complaint.assignedTo = assignedTo;

    await complaint.save();
    res.json(complaint);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    await complaint.remove();
    res.json({ message: 'Complaint removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};