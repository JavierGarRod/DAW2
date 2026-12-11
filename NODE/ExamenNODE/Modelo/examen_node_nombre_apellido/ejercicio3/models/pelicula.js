const mongoose = require('mongoose')

const pelicula = new mongoose.Schema({
  titulo: { type: String, required: true },
  genero: { type: String, required: true },
  duracion: { type: Number, required: true, min: 1},
  nota: { type: Number, required: true, min: 0, max:10 }
})

// model(nombre, esquema, colección en MongoDB)
const Pelicula = mongoose.model('Pelicula', pelicula, 'peliculas')

module.exports = Pelicula