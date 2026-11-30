const express = require('express');
const router = express.Router();

const PER_PAGE = 10;
const MAX_NAME = 50;
const MAX_MESSAGE = 500;

// Turn any input into text, remove HTML tags, and trim the ends.
// A tag has a letter, / or ! right after the <, so "2 < 3" is left alone.
function clean(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/<[a-z/!][^>]*>/gi, '').trim();
}

function serverError(res, err) {
  console.error('Comments error:', err);
  res.status(500).json({ error: 'Something went wrong on our end. Please try again in a minute.' });
}

// GET /api/comments?page=1 sends one page, newest first
router.get('/', (req, res) => {
  req.db.query('SELECT COUNT(*) AS total FROM comments', (err, rows) => {
    if (err) return serverError(res, err);

    const totalPages = Math.max(1, Math.ceil(rows[0].total / PER_PAGE));
    const page = Math.min(totalPages, Math.max(1, parseInt(req.query.page) || 1));
    const sql = 'SELECT name, message, UNIX_TIMESTAMP(created_at) AS created FROM comments ORDER BY id DESC LIMIT ? OFFSET ?';

    req.db.query(sql, [PER_PAGE, (page - 1) * PER_PAGE], (err, comments) => {
      if (err) return serverError(res, err);
      res.json({ comments, page, totalPages });
    });
  });
});

// POST /api/comments checks and saves one comment
router.post('/', (req, res) => {
  const body = req.body || {};
  const name = clean(body.name);
  const message = clean(body.message);
  const errors = {};

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length > MAX_NAME) errors.name = `Please keep your name to ${MAX_NAME} characters or fewer.`;

  if (!message) errors.message = 'Please write a comment.';
  else if (message.length > MAX_MESSAGE) errors.message = `Please keep your comment to ${MAX_MESSAGE} characters or fewer. Yours has ${message.length}.`;

  if (errors.name || errors.message) return res.status(400).json({ errors });

  // The ? marks keep typed text from being run as SQL. The database sets created_at.
  req.db.query('INSERT INTO comments (name, message) VALUES (?, ?)', [name, message], err => {
    if (err) return serverError(res, err);
    res.status(201).json({ ok: true });
  });
});

module.exports = router;
