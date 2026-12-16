const mongoose = require('mongoose')

const juegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true, unique: true }, // unique -> índice único: MongoDB rechaza títulos repetidos
  plataforma: { type: String, required: true },
  precio: { type: Number, required: true, min: 0 } // min: 0 -> sin precios negativos
})

// model(nombre, esquema, colección en MongoDB)
const Juego = mongoose.model('Juego', juegoSchema, 'juegos')

module.exports = Juego
