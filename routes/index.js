const express = require('express');
const menu = require('../data/menu');
const router = express.Router();

router.get('/', (req, res) => {
  const favorites = [menu.donuts[0], menu.donuts[2], menu.donuts[5]];
  res.render('index', { title: 'Downtown Donuts', page: 'home', favorites });
});

router.get('/menu', (req, res) => {
  res.render('menu', { title: 'Our menu | Downtown Donuts', page: 'menu', menu });
});

module.exports = router;
