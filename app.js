const express = require('express');
const path = require('path');
const createError = require('http-errors');
const { dbMiddleware } = require('./bin/db');

const indexRouter = require('./routes/index');
const commentsRouter = require('./routes/comments');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/api/comments', dbMiddleware, commentsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler: log the details here, show the visitor a friendly message
app.use(function(err, req, res, next) {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  const title = status === 404 ? 'We could not find that page' : 'Something went wrong';
  const message = status === 404 ? 'It may have moved, or the link may be wrong.' : 'Please try again in a minute.';
  res.status(status);
  // Express stops reading anything over 100 KB before our own length check runs
  if (status === 413) return res.json({ errors: { message: 'Please keep your comment to 500 characters or fewer.' } });
  if (req.path.startsWith('/api/')) return res.json({ error: message });
  res.render('error', { title, message, page: '' });
});

module.exports = app;
