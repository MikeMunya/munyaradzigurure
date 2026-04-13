const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Security middleware ────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5000'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json({ limit: '10kb' }));

app.disable('x-powered-by');

// Rate limiter — general
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api', generalLimiter);

// Rate limiter — contact form (stricter)
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { error: 'Too many messages sent. Please try again in an hour.' },
});

// ── Serve images ───────────────────────────────────────────────
app.get('/profile-image', (req, res) => {
  res.sendFile(path.join(__dirname, 'Munyaradzi Gurure image.jpg'));
});

app.get('/project-image/:name', (req, res) => {
  const allowed = ['sekani'];
  const name = req.params.name.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!allowed.includes(name)) return res.status(404).json({ error: 'Not found' });
  const filePath = path.join(__dirname, `${name}.png`);
  res.sendFile(filePath, (err) => {
    if (err) res.status(404).json({ error: 'Image not found' });
  });
});

// ── Contact form endpoint ──────────────────────────────────────
const messages = [];

app.post(
  '/api/contact',
  contactLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).escape()
      .withMessage('Name must be between 2 and 100 characters.'),
    body('email').isEmail().normalizeEmail()
      .withMessage('Please provide a valid email address.'),
    body('subject').trim().isLength({ min: 2, max: 200 }).escape()
      .withMessage('Subject must be between 2 and 200 characters.'),
    body('message').trim().isLength({ min: 10, max: 5000 }).escape()
      .withMessage('Message must be between 10 and 5000 characters.'),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, subject, message } = req.body;
    const entry = {
      id: Date.now(),
      name,
      email,
      subject,
      message,
      date: new Date().toISOString(),
    };
    messages.push(entry);
    console.log('New contact message:', entry);

    res.json({ success: true, message: 'Thank you! Your message has been received.' });
  }
);

// ── API — profile data ────────────────────────────────────────
app.get('/api/profile', (req, res) => {
  res.json({ status: 'ok' });
});

// ── Serve React build in production ───────────────────────────
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client', 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
  });
}

// ── Global error handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
