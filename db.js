import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'feedback.db');

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS people (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id INTEGER NOT NULL,
    text TEXT NOT NULL,
    sentiment TEXT NOT NULL CHECK(sentiment IN ('positive', 'constructive', 'neutral')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (person_id) REFERENCES people(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_feedback_person_id ON feedback(person_id);
  CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at DESC);
`);

// Queries
const queries = {
  // People
  addPerson: db.prepare('INSERT INTO people (name) VALUES (?)'),
  getPeople: db.prepare(`
    SELECT p.id, p.name, COUNT(f.id) as feedback_count
    FROM people p
    LEFT JOIN feedback f ON p.id = f.person_id
    GROUP BY p.id
    ORDER BY p.name ASC
  `),
  deletePerson: db.prepare('DELETE FROM people WHERE id = ?'),

  // Feedback
  addFeedback: db.prepare(`
    INSERT INTO feedback (person_id, text, sentiment)
    VALUES (?, ?, ?)
  `),
  getFeedbackByPerson: db.prepare(`
    SELECT id, text, sentiment, created_at
    FROM feedback
    WHERE person_id = ?
    ORDER BY created_at DESC
  `),
  deleteFeedbackByPerson: db.prepare('DELETE FROM feedback WHERE person_id = ?'),
  getAllFeedback: db.prepare(`
    SELECT f.id, f.person_id, p.name, f.text, f.sentiment, f.created_at
    FROM feedback f
    JOIN people p ON f.person_id = p.id
    ORDER BY f.created_at DESC
    LIMIT 1000
  `),
};

export function addPerson(name) {
  try {
    const result = queries.addPerson.run(name);
    return { success: true, id: result.lastInsertRowid };
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      throw new Error('Person already exists');
    }
    throw err;
  }
}

export function getPeople() {
  return queries.getPeople.all();
}

export function deletePerson(id) {
  const result = queries.deletePerson.run(id);
  return result.changes > 0;
}

export function addFeedback(personId, text, sentiment) {
  const result = queries.addFeedback.run(personId, text, sentiment);
  return { success: true, id: result.lastInsertRowid };
}

export function getFeedbackByPerson(personId) {
  return queries.getFeedbackByPerson.all(personId).map(formatFeedback);
}

export function deleteFeedbackByPerson(personId) {
  const result = queries.deleteFeedbackByPerson.run(personId);
  return result.changes;
}

export function getAllFeedback() {
  return queries.getAllFeedback.all().map(formatFeedback);
}

function formatFeedback(fb) {
  const date = new Date(fb.created_at);
  return {
    id: fb.id,
    person_id: fb.person_id,
    name: fb.name,
    text: fb.text,
    sentiment: fb.sentiment,
    timestamp: fb.created_at,
    formattedDate: formatDateTime(date),
  };
}

function formatDateTime(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${month} ${day}, ${year} at ${hours}:${minutes}`;
}

export default db;
