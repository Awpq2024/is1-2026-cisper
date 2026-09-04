// Configuración de la aplicación Express y sus rutas
const express = require('express');
const lecturaController = require('./controllers/lectura.controller');

const app = express();
app.use(express.json());

// Endpoint especificado en el Contrato OpenAPI (POST /api/v1/lecturas)
app.post('/api/v1/lecturas', (req, res) => lecturaController.crearLectura(req, res));

module.exports = app;