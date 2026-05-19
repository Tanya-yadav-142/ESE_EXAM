const Complaint = require("../models/Complaint");

// Add Complaint
exports.addComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create(req.body);
    res.json({ message: "Complaint added", complaint });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All
exports.getComplaints = async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
};

// Update Status
exports.updateStatus = async (req, res) => {
  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(complaint);
};

// Search by location
exports.searchByLocation = async (req, res) => {
  const complaints = await Complaint.find({
    location: req.query.location,
  });

  res.json(complaints);
};
