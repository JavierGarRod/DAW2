const express = require('express')
const router = express.Router()
const Pelicula = require('../models/pelicula')

// GET /peliculas
router.get('/', async (req, res) => {
  const arrayPeliculas = await Pelicula.find().sort({ titulo: 1 })
  res.render('peliculas', { titulo: 'Peliculas', arrayPeliculas })
})

//ordenado por duración
router.get('/largas', async (req, res) => {
  const arrayPeliculas = await Pelicula.find({ duracion: { $gt: 0 } }).sort({ duracion: 1 })
  res.render('peliculas', { titulo: 'Peliculas por Duración', arrayPeliculas })
})