const express = require('express');
const menu = require('../data/menu');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Downtown Donuts', page: 'home' });
});

router.get('/menu', (req, res) => {
  res.render('menu', { title: 'Our menu | Downtown Donuts', page: 'menu', menu });
});

module.exports = router;
