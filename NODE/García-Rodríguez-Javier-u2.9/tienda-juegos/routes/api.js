// routes/api.js -> API REST de juegos (siempre JSON)
const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')

const MSG_REPETIDO = 'Ya existe un juego con ese título'
const MSG_DATOS = 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios'

// GET /api/juegos · ?plataforma=Switch · ?max=30 · ?plataforma=PC&max=20
router.get('/', async (req, res) => {
  const filtro = {} // vacío = todos

  if (req.query.plataforma) filtro.plataforma = req.query.plataforma

  if (req.query.max !== undefined) {
    const texto = String(req.query.max).trim()
    const max = Number(texto)
    if (texto === '' || isNaN(max)) {
      return res.status(400).json({ error: 'max debe ser un número' })
    }
    filtro.precio = { $lte: max } // menor o igual
  }

  const lista = await Juego.find(filtro).sort({ titulo: 1 })
  res.json(lista) // 200 + array (aunque esté vacío)
})

// GET /api/juegos/:id -> uno
router.get('/:id', async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id)
    if (!juego) {
      return res.status(404).json({ error: 'Juego no encontrado' })
    }
    res.json(juego)
  } catch {
    res.status(400).json({ error: 'Id no válido' })
  }
})

// POST /api/juegos -> crear
router.post('/', async (req, res) => {
  try {
    const nuevo = await Juego.create(req.body)
    res.status(201).json(nuevo) // 201 Created
  } catch (error) {
    if (error.code === 11000) { // título repetido (lo rechaza MongoDB)
      return res.status(400).json({ error: MSG_REPETIDO })
    }
    res.status(400).json({ error: MSG_DATOS })
  }
})

// PUT /api/juegos/:id -> modificar solo los campos que lleguen
router.put('/:id', async (req, res) => {
  try {
    const opciones = { returnDocument: 'after', runValidators: true }
    const actualizado = await Juego.findByIdAndUpdate(req.params.id, req.body, opciones)
    if (!actualizado) {
      return res.status(404).json({ error: 'Juego no encontrado' })
    }
    res.json(actualizado) // 200 + juego ya modificado
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: MSG_REPETIDO })
    }
    if (error.name === 'CastError' && error.path === '_id') {
      return res.status(400).json({ error: 'Id no válido' })
    }
    res.status(400).json({ error: MSG_DATOS })
  }
})

// DELETE /api/juegos/:id -> borrar
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Juego.findByIdAndDelete(req.params.id)
    if (!borrado) {
      return res.status(404).json({ error: 'Juego no encontrado' })
    }
    res.status(204).end() // 204 sin cuerpo
  } catch {
    res.status(400).json({ error: 'Id no válido' })
  }
})

module.exports = router
