// cliente/public/app.js -> usa la API del puerto 3000 con fetch
const API = 'http://localhost:3000/api/juegos'

const divError = document.getElementById('error')
const formulario = document.getElementById('formulario')
const parrafoTotal = document.getElementById('total')
const tbody = document.getElementById('juegos')

function mostrarError(mensaje) {
  divError.textContent = mensaje
  divError.classList.remove('d-none')
}

function ocultarError() {
  divError.classList.add('d-none')
}

async function cargar() {
  try {
    const respuesta = await fetch(API)
    const juegos = await respuesta.json()

    parrafoTotal.textContent = `Total: ${juegos.length} juegos`
    tbody.innerHTML = ''

    for (const juego of juegos) {
      const fila = document.createElement('tr')

      for (const valor of [juego.titulo, juego.plataforma, juego.precio + ' €']) {
        const celda = document.createElement('td')
        celda.textContent = valor // textContent: evita inyectar HTML
        fila.appendChild(celda)
      }

      const celdaBoton = document.createElement('td')
      const boton = document.createElement('button')
      boton.className = 'btn btn-danger btn-sm'
      boton.textContent = 'Borrar'
      boton.dataset.id = juego._id
      celdaBoton.appendChild(boton)
      fila.appendChild(celdaBoton)

      tbody.appendChild(fila)
    }
    ocultarError()
  } catch {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
}

// Añadir: POST con el cuerpo en JSON
formulario.addEventListener('submit', async (e) => {
  e.preventDefault()
  const datos = Object.fromEntries(new FormData(formulario))

  try {
    const respuesta = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })

    if (respuesta.status === 201) {
      formulario.reset()
      ocultarError()
      cargar()
    } else {
      const cuerpo = await respuesta.json()
      mostrarError(cuerpo.error)
    }
  } catch {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
})

// Borrar: un solo listener en el tbody
tbody.addEventListener('click', async (e) => {
  const id = e.target.dataset.id
  if (!id) return
  if (!confirm('¿Seguro que quieres borrar este juego?')) return

  try {
    const respuesta = await fetch(`${API}/${id}`, { method: 'DELETE' })
    if (respuesta.status === 204) {
      cargar()
    } else {
      const cuerpo = await respuesta.json()
      mostrarError(cuerpo.error)
    }
  } catch {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
})

cargar()
