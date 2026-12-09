# tienda-juegos · GameZone (U2.8 · CRUD de juegos)

1. `npm install`
2. Copia `.env.example` a `.env` y pon tu usuario, contraseña y cluster de Atlas
   (la cadena debe terminar en `/gamezone`).
3. En Atlas crea la BD `gamezone` con las colecciones `juegos` y `plataformas`
   e inserta los documentos del enunciado.
4. `npm run dev` y abre http://localhost:3000

## Rutas de juegos

| Operación | Método | Ruta |
|---|---|---|
| Listar | GET | `/juegos` (y `/juegos/baratos`) |
| Formulario nuevo | GET | `/juegos/crear` |
| Crear | POST | `/juegos` |
| Ver / editar | GET | `/juegos/:id` |
| Editar | PUT | `/juegos/:id` (fetch) |
| Eliminar | DELETE | `/juegos/:id` (fetch) |

`/juegos/baratos` y `/juegos/crear` van antes que `/juegos/:id`.
