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

router.get('/about', (req, res) => {
  const years = new Date().getFullYear() - 1992;
  res.render('about', { title: 'About us | Downtown Donuts', page: 'about', years });
});

router.get('/comments', (req, res) => {
  res.render('comments', { title: 'Comments | Downtown Donuts', page: 'comments' });
});

module.exports = router;
