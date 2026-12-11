require('dotenv').config({ quiet: true }) // primera línea
const mongoose = require('mongoose')

// ---------- Base de datos ----------
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

// ---------- Vistas (EJS) ----------
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

// ---------- Middlewares (leen formularios y JSON) ----------
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get('/peliculas/crear', async (req, res) => {
  res.render('view/crear', { titulo: 'Crear Pelicula' })
})