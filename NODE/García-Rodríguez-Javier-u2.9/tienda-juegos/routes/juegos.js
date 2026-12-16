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

// GET /juegos/crear -> formulario de alta (¡antes que /:id!)
router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo juego', datos: {} })
})

// POST /juegos -> guarda el juego y vuelve al listado
router.post('/', async (req, res) => {
  try {
    await Juego.create(req.body) // { titulo, plataforma, precio }
    res.redirect('/juegos')
  } catch (error) {
    res.render('crear', {
      titulo: 'Nuevo juego',
      datos: req.body, // para no perder lo que escribió el usuario
      error: 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios'
    })
  }
})

// GET /juegos/:id -> detalle (después de /baratos y /crear)
router.get('/:id', async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id)
    if (!juego) throw new Error('No existe')
    res.render('detalle', { titulo: juego.titulo, juego, error: false })
  } catch (error) {
    res.render('detalle', {
      titulo: 'Error',
      error: true,
      mensaje: 'Juego no encontrado'
    })
  }
})

// PUT /juegos/:id -> edita (fetch desde detalle.ejs, responde JSON)
router.put('/:id', async (req, res) => {
  try {
    const editado = await Juego.findByIdAndUpdate(req.params.id, req.body, {
      runValidators: true // aplica también al editar las reglas del esquema
    })
    if (!editado) {
      return res.json({ estado: false, mensaje: 'El juego no existe' })
    }
    res.json({ estado: true, mensaje: 'Juego editado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo editar: revisa los datos' })
  }
})

// DELETE /juegos/:id -> elimina (fetch desde detalle.ejs, responde JSON)
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Juego.findByIdAndDelete(req.params.id)
    if (!borrado) {
      return res.json({ estado: false, mensaje: 'El juego no existe' })
    }
    res.json({ estado: true, mensaje: 'Juego eliminado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})

module.exports = router
