const analyzeComplaint = require("../utils/aiService");
const Complaint = require("../models/Complaint");

exports.analyze = async (req, res) => {
  const existing = await Complaint.findOne({ title: req.body.title });
  const result = await analyzeComplaint(req.body, !!existing);
  res.json({ analysis: result });
};
