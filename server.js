import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  addPerson,
  getPeople,
  deletePerson,
  addFeedback,
  getFeedbackByPerson,
  deleteFeedbackByPerson,
  getAllFeedback,
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Error handler middleware
function handleError(res, err, statusCode = 400) {
  console.error(err);
  res.status(statusCode).json({ error: err.message || 'An error occurred' });
}

// Routes

// Get all people
app.get('/api/people', (req, res) => {
  try {
    const people = getPeople();
    res.json(people);
  } catch (err) {
    handleError(res, err, 500);
  }
});

// Add a person
app.post('/api/people', (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Name is required and must be a string' });
  }
  try {
    const result = addPerson(name.trim());
    res.status(201).json(result);
  } catch (err) {
    handleError(res, err);
  }
});

// Delete a person
app.delete('/api/people/:id', (req, res) => {
  try {
    const success = deletePerson(parseInt(req.params.id));
    res.json({ success });
  } catch (err) {
    handleError(res, err, 500);
  }
});

// Get feedback for a specific person
app.get('/api/feedback/:personId', (req, res) => {
  try {
    const feedback = getFeedbackByPerson(parseInt(req.params.personId));
    res.json(feedback);
  } catch (err) {
    handleError(res, err, 500);
  }
});

// Add feedback
app.post('/api/feedback', (req, res) => {
  const { person_id, text, sentiment } = req.body;

  if (!person_id || typeof person_id !== 'number') {
    return res.status(400).json({ error: 'Valid person_id is required' });
  }
  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'Feedback text is required' });
  }
  if (!['positive', 'constructive', 'neutral'].includes(sentiment)) {
    return res.status(400).json({ error: 'Sentiment must be positive, constructive, or neutral' });
  }

  try {
    const result = addFeedback(person_id, text.trim(), sentiment);
    res.status(201).json(result);
  } catch (err) {
    handleError(res, err, 500);
  }
});

// Delete all feedback for a person
app.delete('/api/feedback/:personId', (req, res) => {
  try {
    const count = deleteFeedbackByPerson(parseInt(req.params.personId));
    res.json({ success: true, count });
  } catch (err) {
    handleError(res, err, 500);
  }
});

// Get all feedback (for export/admin purposes)
app.get('/api/feedback', (req, res) => {
  try {
    const feedback = getAllFeedback();
    res.json(feedback);
  } catch (err) {
    handleError(res, err, 500);
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve index
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Team Feedback Tracker server running on http://localhost:${PORT}`);
});
