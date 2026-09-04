// Capa de Controlador / Interfaz HTTP
const lecturaService = require('../services/lectura.service');

class LecturaController {
  crearLectura(req, res) {
    try {
      const lecturaRegistrada = lecturaService.registrarLectura(req.body);
      return res.status(201).json(lecturaRegistrada);
    } catch (error) {
      if (error.message === 'EL_EPC_ES_REQUERIDO' || error.message === 'EL_LECTOR_ID_ES_REQUERIDO') {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}

module.exports = new LecturaController();