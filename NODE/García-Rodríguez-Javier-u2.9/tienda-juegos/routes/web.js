const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')
const Plataforma = require('../models/plataforma')

// GET /
router.get('/', async (req, res) => {
  const totalJuegos = await Juego.countDocuments()
  const totalPlataformas = await Plataforma.countDocuments()
  const totalSwitch = await Juego.countDocuments({ plataforma: 'Switch' })
  res.render('index', { titulo: 'GameZone', totalJuegos, totalPlataformas, totalSwitch })
})

module.exports = router
