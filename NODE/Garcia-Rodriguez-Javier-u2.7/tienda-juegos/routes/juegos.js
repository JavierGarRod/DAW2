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

module.exports = router
