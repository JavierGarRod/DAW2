const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')

// GET /juegos
router.get('/', async (req, res) => {
  const arrayJuegos = await Juego.find().sort({ titulo: 1 })
  res.render('juegos', { titulo: 'Juegos', arrayJuegos })
})

// GET /juegos/baratos -> el filtro lo hace MongoDB ($lt = menor que)
router.get('/baratos', async (req, res) => {
  const arrayJuegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 })
  res.render('juegos', { titulo: 'Juegos baratos', arrayJuegos })
})

// GET /juegos/crear -> formulario vacío
router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo juego', error: null, datos: {} })
})

// POST /juegos -> guarda el juego y vuelve al listado
router.post('/', async (req, res) => {
  try {
    await Juego.create(req.body)
    res.redirect('/juegos')
  } catch (err) {
    res.render('crear', {
      titulo: 'Nuevo juego',
      error: 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios',
      datos: req.body
    })
  }
})

module.exports = router
