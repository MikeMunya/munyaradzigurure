const { body, validationResult } = require('express-validator');

const validate = (validations) => {
  return async (req) => {
    for (const validation of validations) {
      const result = await validation.run(req);
      if (result.errors.length) break;
    }
    return validationResult(req);
  };
};

const validations = [
  body('name').trim().isLength({ min: 2, max: 100 }).escape()
    .withMessage('Name must be between 2 and 100 characters.'),
  body('email').isEmail().normalizeEmail()
    .withMessage('Please provide a valid email address.'),
  body('subject').trim().isLength({ min: 2, max: 200 }).escape()
    .withMessage('Subject must be between 2 and 200 characters.'),
  body('message').trim().isLength({ min: 10, max: 5000 }).escape()
    .withMessage('Message must be between 10 and 5000 characters.'),
];

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const errors = await validate(validations)(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, subject, message } = req.body;
    console.log('New contact message:', { name, email, subject, message, date: new Date().toISOString() });

    return res.status(200).json({ success: true, message: 'Thank you! Your message has been received.' });
  } catch (err) {
    console.error('Contact form error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
