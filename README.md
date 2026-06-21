# E-Commerce Backend

Backend de e-commerce construido con Node.js, Express, MongoDB, Handlebars y Socket.IO.

## Instalacion

```bash
npm install
```

## Configuracion

Copiar `.env.example` a `.env` y configurar la URI de MongoDB:

```bash
cp .env.example .env
```

## Ejecucion

```bash
npm start
# o en modo desarrollo:
npm run dev
```

El servidor se inicia en http://localhost:8080

## Endpoints

### Products
- GET /api/products - Listar productos (con paginacion)
- GET /api/products/:pid - Obtener producto por ID
- POST /api/products - Crear producto
- PUT /api/products/:pid - Actualizar producto
- DELETE /api/products/:pid - Eliminar producto

### Carts
- POST /api/carts - Crear carrito
- GET /api/carts/:cid - Ver carrito
- POST /api/carts/:cid/products/:pid - Agregar producto al carrito
- DELETE /api/carts/:cid/products/:pid - Eliminar producto del carrito
- PUT /api/carts/:cid - Actualizar productos del carrito
- PUT /api/carts/:cid/products/:pid - Actualizar cantidad de producto
- DELETE /api/carts/:cid - Vaciar carrito

### Views
- /products - Lista de productos con paginacion
- /products/:pid - Detalle de producto
- /carts/:cid - Vista del carrito
- /realtimeproducts - Productos en tiempo real (WebSocket)
