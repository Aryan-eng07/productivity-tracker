const TimeLog = require('../models/TimeLog');
const { URL } = require('url');

// Add new time logs from the extension
exports.addLogs = async (req, res) => {
  try {
    const logs = req.body.map(log => ({
      ...log,
      user: req.user.id,
      domain: new URL(log.url).hostname,
    }));

    await TimeLog.insertMany(logs);
    res.status(201).json({ msg: 'Logs saved successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Get analytics data for the dashboard
exports.getAnalytics = async (req, res) => {
    // This is a simplified example. A real implementation would involve
    // complex aggregation using the Mongoose aggregation pipeline.
    try {
        const logs = await TimeLog.find({ user: req.user.id });
        res.json(logs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};