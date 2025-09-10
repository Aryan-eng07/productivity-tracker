const Classification = require('../models/Classification');

// Get all classifications for the logged-in user
exports.getClassifications = async (req, res) => {
  try {
    const classifications = await Classification.find({ user: req.user.id });
    res.json(classifications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Set or update a classification for a specific domain
exports.setClassification = async (req, res) => {
  const { domain, category } = req.body;

  // Basic validation
  if (!domain || !['productive', 'unproductive', 'neutral'].includes(category)) {
    return res.status(400).json({ msg: 'Invalid domain or category provided.' });
  }

  try {
    const classificationFields = {
      user: req.user.id,
      domain: domain.toLowerCase().replace('www.', ''), // Standardize domain
      category,
    };

    // Use findOneAndUpdate with 'upsert' to either update an existing
    // classification or create a new one if it doesn't exist.
    const classification = await Classification.findOneAndUpdate(
      { user: req.user.id, domain: classificationFields.domain },
      { $set: classificationFields },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json(classification);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};