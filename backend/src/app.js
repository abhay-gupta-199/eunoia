const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(rateLimit({
  windowMs: 60 * 1000,
  max: 120
}));

app.get('/health', (req, res) => res.json({ ok: true }));
app.get('/', (req, res) => res.json({ message: 'Eunoia backend — Step 1 ready' }));

// Auth routes
app.use('/api/auth', require('./routes/auth.routes'));

// User routes
app.use('/api/users', require('./routes/users.routes'));

// Posts routes
app.use('/api/posts', require('./routes/posts.routes'));

// Comments routes
app.use('/api', require('./routes/comments.routes'));

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;

