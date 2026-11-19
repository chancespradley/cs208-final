const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Downtown Donuts', page: 'home' });
});

module.exports = router;
