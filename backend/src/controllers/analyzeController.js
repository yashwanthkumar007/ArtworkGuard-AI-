const agentService = require("../services/agentService");

exports.analyze = async (req, res) => {
  try {
    const result = await agentService.process(req.file, req.body.country);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};