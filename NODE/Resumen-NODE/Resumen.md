## U2.1 – INTRODUCCIÓN A NODE.JS

### ¿Qué es Node.js?
- Entorno de ejecución de JavaScript fuera del navegador.
- Utiliza el motor **V8** de Google Chrome.
- Permite trabajar con archivos, servidores, redes y procesos.
- No es un framework ni una librería.

### Navegador vs Node.js

| Navegador | Node.js |
|---|---|
| `window`, `document` | `process`, `fs`, `path` |
| Tiene DOM | No tiene DOM |
| Frontend | Backend |
| No accede directamente a archivos del equipo | Puede trabajar con archivos |

### Síncrono vs asíncrono
- **Síncrono:** espera a que termine una operación para continuar.
- **Asíncrono:** inicia una operación y continúa ejecutando otras instrucciones.
- **No bloqueante:** no detiene el resto del programa mientras espera.

### Concurrencia vs paralelismo
- **Concurrencia:** varias tareas progresan alternándose.
- **Paralelismo:** varias tareas se ejecutan literalmente al mismo tiempo.

### Event Loop
Mecanismo que coordina las operaciones asíncronas y ejecuta los callbacks cuando están preparados.

### Callback
Función que se pasa como argumento a otra función para ejecutarse posteriormente.

```js
function saludar(callback) {
    console.log('Hola');
    callback();
}

saludar(() => console.log('Adiós'));
```

### Comandos
```bash
node -v       # Versión de Node.js
npm -v        # Versión de npm
node hola.js  # Ejecutar archivo
node          # Abrir REPL
.exit         # Salir del REPL
```

---

## U2.2 – ASINCRONÍA, MÓDULOS Y NPM

### Callback Hell
Anidamiento excesivo de callbacks. Dificulta la lectura y el mantenimiento del código. Se evita utilizando promesas y `async/await`.

### Promesas (Promise)
Representan el resultado futuro de una operación asíncrona.

Estados:
- `pending`: pendiente.
- `fulfilled`: completada correctamente.
- `rejected`: error.

Métodos:
- `.then()`: resultado correcto.
- `.catch()`: captura errores.
- `.finally()`: se ejecuta al finalizar, haya éxito o error.

```js
const fs = require('fs/promises');

fs.readFile('archivo.txt', 'utf8')
    .then(texto => console.log(texto))
    .catch(err => console.log(err.message));
```

### Async / Await
- `async`: declara una función asíncrona que devuelve una promesa.
- `await`: espera el resultado de una promesa.
- `try/catch`: permite controlar errores.

```js
const fs = require('fs/promises');

async function leer() {
    try {
        const texto = await fs.readFile('archivo.txt', 'utf8');
        console.log(texto);
    } catch (err) {
        console.log(err.message);
    }
}

leer();
```

### Promise.all()
Espera varias promesas a la vez. Si una falla, se rechaza el conjunto.

```js
const resultados = await Promise.all([
    fs.readFile('a.txt', 'utf8'),
    fs.readFile('b.txt', 'utf8')
]);
```

### Tipos de módulos
- **Core:** incluidos en Node.js (`fs`, `http`, `path`).
- **Propios:** creados por nosotros (`./datos`).
- **Terceros:** instalados mediante npm (`express`).

### CommonJS
Exportar:
```js
module.exports = { nombre, saludar };
```

Importar:
```js
const datos = require('./datos');
```

### ES Modules
Exportar:
```js
export const nombre = 'Ana';
```

Importar:
```js
import { nombre } from './datos.mjs';
```

| CommonJS | ES Modules |
|---|---|
| `require()` | `import` |
| `module.exports` | `export` |
| Tradicional | Estándar moderno |
| Configuración habitual CommonJS | `.mjs` o `"type": "module"` |

### NPM
Gestor de paquetes de Node.js.

| Comando | Función |
|---|---|
| `npm init -y` | Crear package.json |
| `npm install express` | Instalar paquete |
| `npm i express` | Instalar paquete |
| `npm uninstall express` | Desinstalar paquete |
| `npm install` | Instalar dependencias |
| `npm start` | Ejecutar script start |
| `npm run dev` | Ejecutar script dev |

### Archivos importantes
- `package.json`: información, scripts y dependencias.
- `package-lock.json`: versiones concretas de dependencias.
- `node_modules/`: paquetes instalados.
- `.gitignore`: archivos que Git debe ignorar.

---

## U2.3 – CORE DE NODE.JS

### ¿Qué es el core?
Conjunto de módulos incluidos en Node.js. No necesitan instalarse con npm.

| Módulo | Función |
|---|---|
| `fs` | Archivos y carpetas |
| `path` | Rutas |
| `http` | Servidores web |
| `events` | Eventos |
| `os` | Información del sistema |
| `crypto` | Hashes e identificadores |
| `process` | Información del proceso |

### fs – Trabajar con archivos
```js
const fs = require('fs');

fs.mkdirSync('datos', { recursive: true }); // Crear carpeta
fs.writeFileSync('datos/a.txt', 'Hola');    // Crear o sobrescribir
fs.appendFileSync('datos/a.txt', ' Mundo'); // Añadir contenido
fs.readFileSync('datos/a.txt', 'utf8');     // Leer archivo
fs.readdirSync('datos');                    // Listar carpeta
fs.existsSync('datos/a.txt');               // Comprobar existencia
```

### path – Trabajar con rutas
```js
const path = require('path');

path.join(__dirname, 'datos', 'a.txt'); // Unir rutas
path.basename(ruta); // Nombre del archivo
path.extname(ruta);  // Extensión
path.dirname(ruta);  // Carpeta
```

`__dirname`: carpeta donde se encuentra el archivo actual.

### os – Información del sistema
```js
const os = require('os');

os.userInfo();  // Usuario
os.type();      // Sistema operativo
os.release();   // Versión del sistema
os.cpus();      // Procesadores
os.totalmem();  // Memoria total
os.freemem();   // Memoria libre
```

### crypto
```js
const crypto = require('crypto');

crypto.randomUUID();       // Identificador único
crypto.randomInt(1, 7);    // Aleatorio (7 no incluido)
crypto.createHash('sha256'); // Crear hash
```

### process
Información y control del proceso actual.
- `process.version`: versión de Node.
- `process.argv`: argumentos.
- `process.env`: variables de entorno.
- `process.cwd()`: directorio de trabajo.
- `process.exit()`: finalizar proceso.

### Temporizadores
```js
setTimeout(() => {}, 2000); // Ejecuta una vez
setInterval(() => {}, 1000); // Repite periódicamente
clearTimeout(id);  // Cancela timeout
clearInterval(id); // Cancela interval
```

### Buffer y Streams
- **Buffer:** representa datos binarios en bytes.
- **Stream:** procesa datos por fragmentos (`chunks`).
- **pipe():** conecta un stream de lectura con uno de escritura.

```js
const fs = require('fs');

const lectura = fs.createReadStream('origen.txt');
const escritura = fs.createWriteStream('copia.txt');

lectura.pipe(escritura);
```

Eventos de streams:
- `data`: llega un fragmento.
- `end`: termina la lectura.

### EventEmitter
Permite emitir eventos y escuchar cuándo ocurren.

```js
const EventEmitter = require('events');
const emisor = new EventEmitter();

emisor.on('saludo', msg => console.log(msg)); // Escucha siempre
emisor.once('saludo', () => console.log('Una vez')); // Solo una vez
emisor.emit('saludo', 'Hola'); // Lanza evento
```

| Método | Función |
|---|---|
| `on()` | Escucha siempre |
| `once()` | Escucha una vez |
| `emit()` | Emite evento |
| `removeAllListeners()` | Elimina oyentes |

---

## U2.4 – SERVIDOR HTTP CON NODE.JS

### ¿Qué es HTTP?
Protocolo de comunicación entre cliente (navegador) y servidor.

- **Petición:** método, URL, cabeceras y cuerpo.
- **Respuesta:** código de estado, cabeceras y contenido.

### Métodos HTTP

| Método | Función |
|---|---|
| GET | Consultar datos |
| POST | Enviar o crear datos |
| PUT | Modificar datos |
| DELETE | Eliminar datos |

### Códigos de estado

| Código | Significado |
|---|---|
| 200 | OK |
| 201 | Creado |
| 302 | Redirección |
| 400 | Petición incorrecta |
| 404 | No encontrado |
| 500 | Error del servidor |

Regla: 2xx éxito / 3xx redirección / 4xx error del cliente / 5xx error del servidor.

### Crear servidor HTTP
```js
const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end('<h1>Hola desde Node.js</h1>');
});

servidor.listen(3000);
```

### req y res
**req = petición recibida**
- `req.method`: método HTTP.
- `req.url`: URL solicitada.
- `req.headers`: cabeceras.
- Es un stream de lectura.

**res = respuesta enviada**
- `res.statusCode`: código de estado.
- `res.setHeader()`: establece cabecera.
- `res.writeHead()`: estado y cabeceras.
- `res.end()`: envía y termina la respuesta.

IMPORTANTE: toda respuesta debe terminar con `res.end()`.

### GET vs POST
- **GET:** envía los datos en la URL.
- **POST:** envía los datos en el cuerpo de la petición.

En un formulario:
- `action`: ruta de destino.
- `method`: método HTTP.
- `name`: nombre de cada dato.

### Recibir datos POST
```js
let cuerpo = '';

req.on('data', chunk => {
    cuerpo += chunk;
});

req.on('end', () => {
    const params = new URLSearchParams(cuerpo);
    const datos = Object.fromEntries(params);

    res.writeHead(200, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(datos));
});
```

---

## U2.5 – EXPRESS Y VISTAS EJS

### ¿Qué es Express?
Framework web para Node.js que simplifica:
- Rutas.
- Servidores.
- Formularios.
- Archivos estáticos.
- Respuestas JSON.

Instalación:
```bash
npm install express
```

### Crear aplicación
```js
const express = require('express');
const app = express();

app.get('/acerca', (req, res) => {
    res.send('<h2>Acerca</h2>');
});

app.listen(3000);
```

### Respuestas Express
| Método | Función |
|---|---|
| `res.send()` | Envía texto o HTML |
| `res.sendFile()` | Envía un archivo |
| `res.render()` | Procesa una vista EJS |
| `res.redirect()` | Redirige |
| `res.status()` | Establece código HTTP |
| `res.json()` | Envía JSON |

### Archivos estáticos
Carpeta habitual: `public/`.

```js
app.use(express.static(__dirname + '/public'));
```

Permite acceder a CSS, imágenes y JavaScript del navegador.

### Middleware
Función que se ejecuta durante el recorrido de una petición.

Recibe:
- `req`: petición.
- `res`: respuesta.
- `next`: continúa al siguiente middleware.

```js
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
```

Si el middleware no responde, debe llamar a `next()`.

### Página 404
Siempre se coloca al final, después de todas las rutas.

```js
app.use((req, res) => {
    res.status(404).send('Página no encontrada');
});
```

### EJS
Permite crear HTML dinámico utilizando datos enviados desde las rutas.

Instalación:
```bash
npm install ejs
```

Configuración:
```js
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
```

Enviar datos:
```js
app.get('/', (req, res) => {
    const titulo = 'Inicio';
    res.render('index', { titulo });
});
```

### Etiquetas EJS (MUY IMPORTANTE)

| Etiqueta | Función |
|---|---|
| `<%= variable %>` | Imprime escapando HTML |
| `<% código %>` | Ejecuta JavaScript sin imprimir |
| `<%- código %>` | Inserta HTML sin escapar |

Ejemplos:
```ejs
<h1><%= titulo %></h1>

<% if (usuarios.length > 0) { %>
    <% usuarios.forEach(usuario => { %>
        <p><%= usuario.nombre %></p>
    <% }) %>
<% } %>
```

IMPORTANTE: `<%=` ayuda a evitar inyección HTML/XSS al mostrar datos de usuarios.

### Parciales (includes)
Permiten reutilizar cabecera, pie y otras partes comunes.

```ejs
<%- include('partials/cabecera') %>

<h1>Contenido</h1>

<%- include('partials/pie') %>
```

---

## U2.6 – RUTAS CON EXPRESS.ROUTER

### ¿Para qué sirve Router?
Permite separar y organizar rutas en diferentes archivos, evitando tener todo en `app.js`.

### Crear un router
Archivo `routes/pokemon.js`:

```js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Panel de Pokémon');
});

module.exports = router;
```

### Conectar router en app.js
```js
app.use('/pokemon', require('./routes/pokemon'));
```

### Regla fundamental
**URL FINAL = PREFIJO DE app.use() + RUTA DEL ROUTER**

| Prefijo app.use | Ruta router | URL final |
|---|---|---|
| `/` | `/` | `/` |
| `/` | `/contacto` | `/contacto` |
| `/pokemon` | `/` | `/pokemon` |
| `/pokemon` | `/crear` | `/pokemon/crear` |

### Enviar datos a EJS
```js
const arrayPokemon = [
    { id: 'pk01', nombre: 'Caterpie', tipo: 'Bicho' },
    { id: 'pk02', nombre: 'Magikarp', tipo: 'Agua' }
];

router.get('/', (req, res) => {
    res.render('pokemon', {
        titulo: 'Pokémon',
        arrayPokemon
    });
});
```

### Recorrer datos en EJS
```ejs
<% if (arrayPokemon.length > 0) { %>

    <% arrayPokemon.forEach(pokemon => { %>
        <p><%= pokemon.nombre %></p>
        <p><%= pokemon.tipo %></p>
    <% }) %>

<% } else { %>
    <p>No hay Pokémon todavía.</p>
<% } %>
```

### Bootstrap
Framework CSS que proporciona estilos preparados.
- `table`: tabla.
- `table-dark`: tabla oscura.
- `btn`: botón.
- `btn-warning`: botón amarillo.
- `btn-sm`: botón pequeño.

---

## U2.7 – MONGODB Y VARIABLES DE ENTORNO

### MongoDB
Base de datos NoSQL que guarda documentos con estructura parecida a JSON.

- **Base de datos:** contiene colecciones.
- **Colección:** contiene documentos.
- **Documento:** contiene campos y valores.
- `_id`: identificador generado automáticamente si no se proporciona.

### MongoDB Atlas
Servicio para alojar MongoDB en la nube.

Conceptos:
- Cluster: servidor donde se aloja la base de datos.
- Database Access: usuarios de base de datos.
- Network Access: permisos de acceso por IP.
- Connection String: cadena de conexión.

### Variables de entorno (.env)
Se utilizan para guardar configuraciones y datos sensibles fuera del código.

Ejemplo de `.env`:
```env
PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:CONTRASEÑA@cluster.mongodb.net/pokemon
```

### dotenv
Paquete que lee `.env` y carga sus valores en `process.env`.

Instalar:
```bash
npm install dotenv
```

Cargar al principio de `app.js`:
```js
require('dotenv').config({ quiet: true });

const PORT = process.env.PORT || 3000;
```

### .gitignore
Evita subir archivos innecesarios o secretos a GitHub.

```gitignore
node_modules/
.env
```

- `.env`: contiene valores reales y NO se sube.
- `.env.example`: plantilla sin contraseñas reales y SÍ se puede subir.

### Mongoose
Librería ODM que permite trabajar con MongoDB desde Node.js.

Instalación:
```bash
npm install mongoose
```

Conexión:
```js
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Base de datos conectada'))
    .catch(err => console.error('Error BD:', err.message));
```

`mongoose.connect()` devuelve una promesa.

### Schema y Model
- **Schema:** define los campos, tipos y validaciones.
- **Model:** objeto que permite consultar y modificar la colección.

Ejemplo:
```js
const mongoose = require('mongoose');

const pokemonSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    tipo: { type: String, required: true },
    descripcion: String
});

const Pokemon = mongoose.model(
    'Pokemon',
    pokemonSchema,
    'pokemon'
);

module.exports = Pokemon;
```

`required: true` significa que el campo es obligatorio.

### Consultas Mongoose (MUY IMPORTANTE)

| Método | Función |
|---|---|
| `Pokemon.find()` | Busca todos |
| `Pokemon.find({tipo:'Agua'})` | Filtra por tipo |
| `Pokemon.findById(id)` | Busca por ID |
| `Pokemon.create(datos)` | Crea documento |
| `Pokemon.findByIdAndUpdate(id, datos)` | Modifica documento |
| `Pokemon.findByIdAndDelete(id)` | Elimina documento |
| `Pokemon.countDocuments()` | Cuenta documentos |

Todas devuelven promesas. Se pueden utilizar con `await` dentro de una función `async`.

### Usar Mongoose en una ruta
```js
const Pokemon = require('../models/pokemon');

router.get('/', async (req, res) => {
    const arrayPokemon = await Pokemon.find();

    res.render('pokemon', {
        titulo: 'Pokémon',
        arrayPokemon
    });
});
```

---

# DIFERENCIAS QUE DEBES MEMORIZAR

| Conceptos | Diferencia |
|---|---|
| Node.js / Express | Node.js es un entorno; Express es un framework |
| Síncrono / Asíncrono | Espera / continúa sin esperar |
| Concurrencia / Paralelismo | Alternancia / ejecución simultánea |
| Callback / Promise | Función posterior / objeto que representa resultado futuro |
| `then()` / `catch()` | Éxito / error |
| `async` / `await` | Declara función asíncrona / espera promesa |
| CommonJS / ES Modules | `require` y `module.exports` / `import` y `export` |
| `fs` / `path` | Archivos / rutas |
| Buffer / Stream | Bytes / datos por fragmentos |
| GET / POST | Datos en URL / datos en cuerpo |
| req / res | Petición recibida / respuesta enviada |
| `send()` / `sendFile()` / `render()` | Texto o HTML / archivo / vista EJS |
| Middleware / Ruta | Interviene en el recorrido / responde a URL y método |
| `<%= %>` / `<% %>` / `<%- %>` | Imprime escapando / ejecuta JS / inserta HTML |
| app / Router | Configura aplicación / agrupa rutas |
| `.env` / `.env.example` | Secretos reales / plantilla sin secretos |
| Schema / Model | Define estructura / permite consultar colección |
| MongoDB / Mongoose | Base de datos / librería para trabajar con ella |

# PREGUNTAS RÁPIDAS DE EXAMEN

**¿Node.js es un framework?**  
No, es un entorno de ejecución de JavaScript.

**¿Qué motor utiliza Node.js?**  
V8.

**¿Qué es el Event Loop?**  
Mecanismo que coordina operaciones asíncronas.

**¿Qué es un callback?**  
Función que se pasa como argumento para ejecutarse posteriormente.

**¿Qué es Callback Hell?**  
Anidamiento excesivo de callbacks.

**¿Cuáles son los estados de una promesa?**  
Pending, fulfilled y rejected.

**¿Para qué sirve Promise.all()?**  
Para esperar varias promesas a la vez.

**¿Qué hace require()?**  
Importa módulos CommonJS.

**¿Qué hace module.exports?**  
Exporta elementos de un módulo CommonJS.

**¿Para qué sirve npm?**  
Para gestionar paquetes y dependencias.

**¿Qué hace fs?**  
Trabaja con archivos y carpetas.

**¿Qué hace path?**  
Construye y descompone rutas.

**¿Qué hace pipe()?**  
Conecta streams.

**¿Qué hace EventEmitter?**  
Permite emitir eventos y escuchar eventos.

**¿Qué diferencia hay entre GET y POST?**  
GET envía datos en la URL y POST en el cuerpo.

**¿Qué diferencia hay entre req y res?**  
req contiene la petición y res construye la respuesta.

**¿Por qué hay que utilizar res.end() en HTTP?**  
Para finalizar y enviar la respuesta.

**¿Qué es un middleware?**  
Una función que interviene durante el recorrido de una petición y recibe req, res y next.

**¿Dónde se coloca el 404?**  
Al final de todas las rutas.

**¿Para qué sirve EJS?**  
Para generar HTML dinámico con datos.

**¿Para qué sirve express.Router()?**  
Para organizar las rutas en archivos separados.

**¿Cómo se calcula la URL final de un router?**  
Prefijo de app.use() + ruta del router.

**¿Qué es MongoDB?**  
Base de datos NoSQL que almacena documentos en colecciones.

**¿Qué es Atlas?**  
Servicio que aloja MongoDB en la nube.

**¿Para qué sirve dotenv?**  
Para cargar variables del archivo .env en process.env.

**¿Por qué no se sube .env a GitHub?**  
Porque puede contener contraseñas y datos sensibles.

**¿Qué es Mongoose?**  
Librería ODM para trabajar con MongoDB desde Node.js.

**¿Qué diferencia hay entre Schema y Model?**  
Schema define la estructura y Model permite realizar consultas.

**¿Qué hace Pokemon.find()?**  
Busca todos los documentos de la colección.

**¿Qué hace Pokemon.create()?**  
Crea y guarda un documento.

---

# RECORDATORIO FINAL

1. `require()` importa y `module.exports` exporta.
2. `async` declara y `await` espera.
3. GET = URL; POST = cuerpo.
4. req = petición; res = respuesta.
5. `res.end()` termina una respuesta HTTP.
6. Middleware = `req`, `res`, `next`.
7. El 404 siempre va al final.
8. EJS: `<%=` imprime escapando, `<%` ejecuta y `<%-` inserta HTML.
9. Router: prefijo + ruta = URL final.
10. MongoDB = documentos y colecciones.
11. `.env` = configuración y secretos.
12. Mongoose = Schema, Model y consultas.