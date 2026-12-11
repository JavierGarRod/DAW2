const http = require('http');
const fs = require('fs');
const path = require('path');

// a) Puerto desde la variable de entorno PORT, o 3000 por defecto
const PORT = process.env.PORT || 3000;

// Qué fichero y qué código corresponden a cada ruta
const rutas = {
  '/': { fichero: 'index.html', codigo: 200 },
  '/peliculas': { fichero: 'servidor.js', codigo: 200 },
  '/peliculas?genero=Comedia': { fichero: 'servidor.js', codigo: 200 },
  '/xyz': {fichero: '404.html', codigo: 404}
};

// Para cualquier otra ruta
const noEncontrada = { fichero: '404.html', codigo: 404 };

const servidor = http.createServer((req, res) => {
  console.log(req.method, req.url);

  // 1) Decidimos qué fichero y qué código toca (sin leer nada todavía)
  const ruta = req.url.split('?')[0]; // quitamos la query string (?x=1)
  const { fichero, codigo } = rutas[ruta] || noEncontrada;

  // 2) Una única lectura de fichero para todas las rutas
  const rutaFichero = path.join(__dirname, 'paginas', fichero);

  fs.writeFileSync('paginas/index.html', 'Hola');

  fs.readFile(rutaFichero, (error, contenido) => {
    if (error) {
      // El fichero no existe o no se puede leer: respondemos 500 y seguimos vivos
      console.error(`No se pudo leer ${fichero}: ${error.message}`);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Error 500: el servidor no ha podido leer el fichero.');
      return;
    }

    const tipo = tipos[path.extname(fichero)] || 'application/octet-stream';
    res.writeHead(codigo, { 'Content-Type': tipo });
    res.end(contenido);
  });
});

// Si el puerto está ocupado avisamos con un mensaje claro en vez de un error largo
servidor.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`El puerto ${PUERTO} ya está en uso. ¿Tienes otro servidor encendido?`);
  } else {
    console.error(error.message);
  }
  process.exit(1);
});

servidor.listen(PUERTO, () => {
  console.log(`Servidor en http://localhost:${PUERTO}`);
});

const arrayPeliculas = [
    { id: 'p01', titulo:'El viaje de chihiro', genero: 'Animación', duracion:125, nota:8.6},
    { id: 'p02', titulo:'Origen', genero: 'Ciencia Ficción', duracion:148, nota:8.8},
    { id: 'p03', titulo:'Toy Story', genero: 'Animación', duracion:81, nota:8.3},
    { id: 'p04', titulo:'Campeones', genero: 'Comedia', duracion:124, nota:6.9},
    { id: 'p05', titulo:'Ocho apellidos vascos', genero: 'Comedia', duracion:98, nota:6.4}
];