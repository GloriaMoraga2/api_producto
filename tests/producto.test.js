// __tests__/producto.test.js
const request = require('supertest');
const app = require('../app');

describe('API Productos - Crear y Obtener', () => {
  test('Crear producto via POST /productos y luego obtenerlo con GET /productos/:id', async () => {
    // Datos del producto que vamos a crear
    const nuevoProducto = { nombre: 'Juguete', precio: 19.99 };

    // 1) Crear via POST
    const postRes = await request(app)
      .post('/productos')
      .send(nuevoProducto)
      .set('Accept', 'application/json');

    expect(postRes.status).toBe(201);
    expect(postRes.body).toHaveProperty('id');
    expect(postRes.body.nombre).toBe(nuevoProducto.nombre);
    expect(postRes.body.precio).toBe(nuevoProducto.precio);

    const idCreado = postRes.body.id;

    // 2) Recuperar via GET
    const getRes = await request(app)
      .get(`/productos/${idCreado}`)
      .set('Accept', 'application/json');

    expect(getRes.status).toBe(200);
    expect(getRes.body).toEqual({
      id: idCreado,
      nombre: nuevoProducto.nombre,
      precio: nuevoProducto.precio
    });
  });

  test('GET /productos/:id devuelve 404 para id inexistente', async () => {
    const res = await request(app).get('/productos/9999');
    expect(res.status).toBe(404);
  });
});
