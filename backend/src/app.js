const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors()); // permite que el frontend consuma la API
app.use(express.json()); // lee cuerpos en formato JSON

// Comprueba que el servidor está activo
app.get('/api/health', (req, res) => {
  res.status(200).json({ estado: 'ok' });
});

// Lista las categorías guardadas en la base de datos
app.get('/api/categorias', (req, res) => {
  const categorias = db.prepare('SELECT * FROM categorias ORDER BY id').all();
  res.status(200).json(categorias);
});

// Rutas que no existen
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Errores inesperados
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status ? 'Solicitud no válida' : 'Error interno del servidor' });
});

module.exports = app;
