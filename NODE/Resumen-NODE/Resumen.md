
# RESUMEN NODE.JS – 2º DAM
## U2.1 – INTRODUCCIÓN A NODE.JS

### 1. ¿Qué es Node.js?

Node.js es un entorno de ejecución que permite ejecutar JavaScript fuera del navegador.

Utiliza el motor V8 de Google Chrome.

Sirve para crear:
- Servidores web.
- APIs REST.
- Aplicaciones en tiempo real.
- Chats.
- Aplicaciones que trabajan con bases de datos.

IMPORTANTE:
- No es un framework.
- No es una librería.
- Es un entorno de ejecución (runtime).
- Permite utilizar JavaScript en el backend.

### 2. JavaScript en navegador vs Node.js

| JavaScript en navegador | Node.js |
|---|---|
| Se ejecuta en el navegador | Se ejecuta en el ordenador o servidor |
| Tiene window y document | No tiene DOM ni window |
| Trabaja con páginas web | Trabaja con ficheros, redes y procesos |
| Accede al DOM | Accede al sistema operativo |
| Se utiliza en frontend | Se utiliza en backend |

Ejemplo navegador:
document.getElementById('titulo');

Ejemplo Node.js:
const fs = require('fs');

### 3. Modelo asíncrono y no bloqueante

SÍNCRONO:
El programa espera a que termine una operación antes de continuar.

ASÍNCRONO:
El programa inicia una operación y continúa ejecutando otras instrucciones mientras espera el resultado.

Ejemplo síncrono:

```javascript
const fs = require('fs');

console.log('Antes');

const texto = fs.readFileSync('archivo.txt', 'utf8');

console.log(texto);
console.log('Después');
```

Ejemplo asíncrono:

```javascript
const fs = require('fs');

console.log('Antes');

fs.readFile('archivo.txt', 'utf8', (err, texto) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(texto);
});

console.log('Después');
```

El código asíncrono permite continuar sin esperar a que termine la lectura.

### 4. Concurrencia y paralelismo

CONCURRENCIA:
Varias tareas avanzan alternándose en el tiempo.

PARALELISMO:
Varias tareas se ejecutan exactamente al mismo tiempo.

Node.js utiliza principalmente un hilo de JavaScript y el Event Loop para gestionar la concurrencia.

### 5. Event Loop

El Event Loop o bucle de eventos permite gestionar las operaciones asíncronas.

Funcionamiento:
1. Se ejecuta el código principal.
2. Se inicia una operación asíncrona.
3. Node.js continúa con otras instrucciones.
4. Cuando termina la operación, queda pendiente su callback.
5. El Event Loop permite ejecutar los callbacks cuando corresponde.

Ejemplo:

```javascript
console.log('Inicio');

setTimeout(() => {
    console.log('Temporizador terminado');
}, 2000);

console.log('Final');
```

Resultado:

Inicio
Final
Temporizador terminado

### 6. Callbacks

Un callback es una función que se pasa como argumento a otra función para que se ejecute posteriormente.

Ejemplo:

```javascript
function saludar(callback) {
    console.log('Hola');
    callback();
}

saludar(() => {
    console.log('Adiós');
});
```

Resultado:
Hola
Adiós

### 7. Características de Node.js

- Asíncrono: permite realizar operaciones sin esperar a que terminen.
- No bloqueante: no detiene la ejecución durante operaciones de entrada y salida.
- Orientado a eventos: responde a eventos.
- Un solo hilo de JavaScript: utiliza el Event Loop.
- Multiplataforma: funciona en Windows, Linux y macOS.
- Open Source: gratuito y de código abierto.
- Rápido: utiliza el motor V8.
- npm: permite instalar paquetes y librerías.

### 8. Instalación de Node.js

1. Entrar en https://nodejs.org/
2. Descargar la versión LTS.
3. Instalar Node.js.
4. Abrir la terminal.
5. Comprobar la instalación.

Comandos:

```bash
node -v
npm -v
```

- node -v: muestra la versión de Node.js.
- npm -v: muestra la versión de npm.

### 9. Primer programa en Node.js

Crear un archivo llamado hola.js:

```javascript
console.log('Hola mundo desde Node.js');

console.log('Versión:', process.version);
```

Ejecutar:

```bash
node hola.js
```

### 10. Consola REPL

Es una consola interactiva de Node.js que permite probar código JavaScript directamente.

Para abrirla:

```bash
node
```

Para salir:

```bash
.exit
```

Para detener un programa:

Ctrl + C


---

## U2.2 – ASINCRONÍA, MÓDULOS Y NPM

### 1. Callbacks y sus problemas

Un callback es una función que se pasa como argumento a otra función y se ejecuta cuando termina una operación o sucede un evento.

Ejemplo:

```javascript
const fs = require('fs');

fs.readFile('archivo.txt', 'utf8', (err, texto) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(texto);
});
```

- fs.readFile(): lee un archivo.
- err: contiene el error si ocurre.
- texto: contiene el contenido del archivo.
- callback: se ejecuta cuando termina la lectura.

CALLBACK HELL:

Es el anidamiento excesivo de callbacks.

Problemas:
- Código difícil de leer.
- Difícil mantenimiento.
- Muchos niveles de anidamiento.
- Gestión de errores repetitiva.

Para solucionarlo utilizamos promesas y async/await.

### 2. Promesas (Promises)

Una promesa es un objeto que representa el resultado futuro de una operación asíncrona.

Tiene tres estados:

- Pending: operación pendiente.
- Fulfilled: operación completada correctamente.
- Rejected: operación fallida.

Métodos principales:

- then(): se ejecuta cuando la promesa termina correctamente.
- catch(): captura los errores.
- finally(): se ejecuta al finalizar, haya éxito o error.

Ejemplo:

```javascript
const fs = require('fs/promises');

fs.readFile('a.txt', 'utf8')
    .then((texto) => {
        console.log(texto);
    })
    .catch((err) => {
        console.log('Error:', err.message);
    });
```

### 3. Encadenamiento de promesas

Permite ejecutar varias operaciones en orden.

Ejemplo:

```javascript
const fs = require('fs/promises');

fs.readFile('a.txt', 'utf8')
    .then((a) => {
        console.log(a);

        return fs.readFile('b.txt', 'utf8');
    })
    .then((b) => {
        console.log(b);
    })
    .catch((err) => {
        console.log(err);
    });
```

La segunda lectura empieza cuando termina la primera.

### 4. Async y Await

Es una forma más sencilla y moderna de trabajar con promesas.

ASYNC:
Se coloca delante de una función e indica que devuelve una promesa.

AWAIT:
Espera el resultado de una promesa dentro de una función async.

Ejemplo:

```javascript
const fs = require('fs/promises');

async function leerArchivo() {

    try {

        const texto = await fs.readFile('a.txt', 'utf8');

        console.log(texto);

    } catch (err) {

        console.log('Error:', err.message);

    }

}

leerArchivo();
```

### 5. Try y Catch

Se utilizan para controlar errores.

- try: contiene el código que queremos ejecutar.
- catch: captura los errores que se produzcan.

Es parecido al sistema de excepciones de Java.

### 6. Promise.all()

Permite ejecutar varias promesas y esperar a que todas terminen correctamente.

Ejemplo:

```javascript
const fs = require('fs/promises');

async function leerArchivos() {

    try {

        const resultados = await Promise.all([
            fs.readFile('a.txt', 'utf8'),
            fs.readFile('b.txt', 'utf8'),
            fs.readFile('c.txt', 'utf8')
        ]);

        console.log(resultados);

    } catch (err) {

        console.log(err);

    }

}

leerArchivos();
```

Se utiliza cuando las operaciones no dependen unas de otras.

### 7. Diferencias entre callbacks, promesas y async/await

| Característica | Callbacks | Promesas | Async/Await |
|---|---|---|---|
| Legibilidad | Baja | Media | Alta |
| Errores | En cada callback | catch() | try/catch |
| Anidamiento | Elevado | Encadenamiento | Sencillo |
| Uso | Tradicional | Intermedio | Moderno |

### 8. ¿Qué es un módulo?

Un módulo es una parte independiente del programa que permite dividir y organizar el código.

Cada archivo JavaScript puede funcionar como un módulo.

Ventajas:
- Dividir el código.
- Reutilizar funciones.
- Organizar proyectos.
- Evitar tener todo el código en un archivo.

Tipos de módulos:

1. Core:
   Incluidos en Node.js.
   Ejemplos: fs, http, path, events.

2. Propios:
   Archivos creados por nosotros.
   Ejemplo: require('./datos').

3. Terceros:
   Instalados mediante npm.
   Ejemplo: require('express').

### 9. CommonJS: module.exports y require

CommonJS es un sistema de módulos de Node.js.

- module.exports: permite exportar elementos.
- require(): permite importar elementos.

Archivo datos.js:

```javascript
const nombre = 'Javier';

function saludar() {
    return 'Hola, soy ' + nombre;
}

module.exports = {
    nombre,
    saludar
};
```

Archivo app.js:

```javascript
const datos = require('./datos');

console.log(datos.nombre);
console.log(datos.saludar());
```

También podemos importar mediante desestructuración:

```javascript
const { saludar } = require('./datos');

console.log(saludar());
```

### 10. Módulos ES: export e import

Es otro sistema de módulos utilizado en JavaScript moderno.

- export: permite exportar elementos.
- import: permite importar elementos.

Archivo datos.mjs:

```javascript
export const nombre = 'Ana';

export function saludar() {
    return 'Hola, soy ' + nombre;
}
```

Archivo app.mjs:

```javascript
import { nombre, saludar } from './datos.mjs';

console.log(nombre);
console.log(saludar());
```

Para utilizar ES Modules en Node.js podemos:

- Utilizar la extensión .mjs.
- Configurar "type": "module" en package.json.

### 11. Diferencias entre CommonJS y ES Modules

| CommonJS | ES Modules |
|---|---|
| require() | import |
| module.exports | export |
| Sistema tradicional | Sistema moderno |
| Habitualmente .js | .mjs o type module |

### 12. ¿Qué es npm?

npm significa Node Package Manager.

Es el gestor de paquetes de Node.js.

Sirve para:
- Instalar librerías.
- Desinstalar paquetes.
- Gestionar dependencias.
- Ejecutar scripts.
- Administrar versiones de paquetes.

Página oficial:
https://www.npmjs.com/

### 13. Comandos principales de npm

| Comando | Función |
|---|---|
| npm init -y | Crea package.json automáticamente |
| npm install paquete | Instala un paquete |
| npm i paquete | Forma abreviada de instalar |
| npm uninstall paquete | Desinstala un paquete |
| npm install | Instala todas las dependencias |
| npm run dev | Ejecuta el script dev |
| npm start | Ejecuta el script start |

Ejemplo:

```bash
npm install cowsay
```

### 14. ¿Qué es package.json?

Es un archivo fundamental de los proyectos Node.js.

Contiene información del proyecto, dependencias y scripts.

Ejemplo:

```json
{
    "name": "pokemon-app",
    "version": "1.0.0",
    "scripts": {
        "start": "node app.js",
        "dev": "node --watch app.js"
    },
    "dependencies": {
        "express": "^5.0.0"
    }
}
```

Campos principales:

- name: nombre del proyecto.
- version: versión del proyecto.
- scripts: comandos personalizados.
- dependencies: paquetes necesarios para ejecutar el proyecto.
- devDependencies: paquetes utilizados principalmente durante el desarrollo.

### 15. Scripts de npm

Permiten definir comandos propios dentro de package.json.

Ejemplo:

```json
"scripts": {
    "start": "node app.js",
    "dev": "node --watch app.js"
}
```

Para ejecutarlos:

```bash
npm start
npm run dev
```

--watch reinicia automáticamente el programa cuando detecta cambios en los archivos.

### 16. node_modules

Es la carpeta donde se almacenan los paquetes instalados.

Características:
- Puede ocupar mucho espacio.
- Contiene las dependencias instaladas.
- Se puede regenerar con npm install.
- No se debe subir a GitHub.

### 17. package-lock.json

Archivo que guarda información detallada de las versiones exactas de las dependencias instaladas.

Sirve para:
- Mantener las versiones consistentes.
- Reproducir instalaciones.
- Evitar diferencias entre equipos.

### 18. .gitignore

Es un archivo que indica qué archivos y carpetas no deben subirse a GitHub.

Ejemplo:

```text
node_modules/
.env
```

No se sube node_modules porque ocupa mucho espacio y puede regenerarse con npm install.

Cuando otra persona descarga el proyecto puede ejecutar:

```bash
npm install
```

Y recuperar las dependencias.


---

## PREGUNTAS IMPORTANTES PARA EL EXAMEN

1. ¿Qué es Node.js?
   Un entorno de ejecución que permite ejecutar JavaScript fuera del navegador.

2. ¿Qué motor utiliza Node.js?
   V8, el motor JavaScript de Google Chrome.

3. ¿Node.js es un framework?
   No, es un entorno de ejecución.

4. ¿Qué significa que sea no bloqueante?
   Que puede continuar ejecutando otras tareas mientras espera una operación.

5. ¿Qué es el Event Loop?
   El mecanismo que gestiona la ejecución de callbacks y operaciones asíncronas.

6. ¿Qué diferencia hay entre concurrencia y paralelismo?
   La concurrencia alterna tareas y el paralelismo ejecuta varias tareas al mismo tiempo.

7. ¿Qué es un callback?
   Una función que se pasa como argumento a otra para ejecutarse posteriormente.

8. ¿Qué es Callback Hell?
   El anidamiento excesivo de callbacks.

9. ¿Qué es una promesa?
   Un objeto que representa el resultado futuro de una operación asíncrona.

10. ¿Para qué sirve then()?
    Para ejecutar código cuando una promesa se resuelve correctamente.

11. ¿Para qué sirve catch()?
    Para capturar errores de una promesa.

12. ¿Para qué sirve async?
    Para declarar una función que devuelve una promesa.

13. ¿Para qué sirve await?
    Para esperar el resultado de una promesa.

14. ¿Para qué sirve Promise.all()?
    Para esperar varias promesas simultáneamente.

15. ¿Qué hace module.exports?
    Exporta elementos de un módulo CommonJS.

16. ¿Qué hace require()?
    Importa un módulo CommonJS.

17. ¿Qué hacen export e import?
    Permiten exportar e importar elementos usando ES Modules.

18. ¿Qué es npm?
    El gestor de paquetes de Node.js.

19. ¿Para qué sirve package.json?
    Para almacenar información del proyecto, dependencias y scripts.

20. ¿Qué contiene node_modules?
    Los paquetes y librerías instalados.

21. ¿Qué contiene package-lock.json?
    La información detallada de las versiones exactas de las dependencias.

22. ¿Por qué no se sube node_modules a GitHub?
    Porque ocupa espacio y puede regenerarse con npm install.


---

## CHULETA RÁPIDA

| Concepto | Palabra clave |
|---|---|
| Node.js | JavaScript fuera del navegador |
| V8 | Motor JavaScript |
| Event Loop | Bucle de eventos |
| Asíncrono | No espera |
| Callback | Función como argumento |
| Callback Hell | Callbacks anidados |
| Promise | Resultado futuro |
| then() | Éxito |
| catch() | Error |
| async | Función asíncrona |
| await | Esperar promesa |
| require() | Importar CommonJS |
| module.exports | Exportar CommonJS |
| import | Importar ES Modules |
| export | Exportar ES Modules |
| npm | Gestor de paquetes |
| package.json | Configuración del proyecto |
| node_modules | Paquetes instalados |
| package-lock.json | Versiones exactas |
| .gitignore | Archivos que no se suben a GitHub |