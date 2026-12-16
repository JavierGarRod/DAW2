require('dotenv').config({ quiet: true }) // primera línea
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const PORT = process.env.PORT || 3000

// ---------- Base de datos ----------
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

// ---------- Vistas (EJS) ----------
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

// ---------- Middlewares (antes de las rutas) ----------
app.use(express.urlencoded({ extended: true })) // formularios -> req.body
app.use(express.json()) // JSON (fetch) -> req.body
// CORS solo para la API y solo para el cliente del puerto 4200 (antes de las rutas)
app.use('/api', cors({ origin: 'http://localhost:4200' }))

// ---------- Rutas ----------
app.use('/', require('./routes/web'))
app.use('/juegos', require('./routes/juegos'))
app.use('/plataformas', require('./routes/plataformas'))
app.use('/api/juegos', require('./routes/api')) // API REST (JSON)

// 404 (siempre después de las rutas)
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'No encontrado' })
})

// ---------- Servidor ----------
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})
