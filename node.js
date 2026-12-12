require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Bonus: Custom middleware to log requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// JSON parsing middleware
app.use(express.json());

// Serve static HTML page at / (shows "My Week 2 API!")
app.use(express.static(path.join(__dirname, 'public')));

// Fallback GET / route in case public/index.html is removed
app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});

// POST /user -> Accepts { name, email }; responds "Hello, [name]!"
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: 'Both name and email are required.',
    });
  }

  res.status(201).send(`Hello, ${name}!`);
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

// Global error-handling middleware (e.g., malformed JSON body)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload.' });
  }
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});