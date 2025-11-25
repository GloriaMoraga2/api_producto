// app.js
const express = require('express');
const app = express();

app.use(express.json());

// "Base de datos" en memoria
const productos = [];
let nextId = 1;

// POST /productos -> crea un producto { nombre, precio }
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || typeof precio !== 'number') {
    return res.status(400).json({ error: 'nombre y precio (number) son requeridos' });
  }
  const producto = { id: nextId++, nombre, precio };
  productos.push(producto);
  res.status(201).json(producto);
});

// GET /productos/:id -> retorna el producto o 404
app.get('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(producto);
});

module.exports = app;
