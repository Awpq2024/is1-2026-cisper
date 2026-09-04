// Capa de Lógica de Negocio / Dominio
const lecturaRepository = require('../repositories/lectura.repository');

class LecturaService {
  registrarLectura(datos) {
    // Validaciones de negocio mínimas
    if (!datos.epc) {
      throw new Error('EL_EPC_ES_REQUERIDO');
    }
    if (!datos.lectorId) {
      throw new Error('EL_LECTOR_ID_ES_REQUERIDO');
    }

    // Persistencia del objeto
    return lecturaRepository.save(datos);
  }
}

module.exports = new LecturaService();