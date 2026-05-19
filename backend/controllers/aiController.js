const analyzeComplaint = require("../utils/aiService");

exports.analyze = async (req, res) => {
  const result = await analyzeComplaint(req.body);
  res.json({ analysis: result });
};
