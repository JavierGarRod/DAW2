// cliente/servidor.js -> Express que SOLO sirve la carpeta public en el puerto 4200
const express = require('express')
const path = require('path')

const app = express()
app.use(express.static(path.join(__dirname, 'public')))

app.listen(4200, () => {
  console.log('Cliente en http://localhost:4200')
})
