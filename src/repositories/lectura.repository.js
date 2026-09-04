// Capa de Persistencia (En Memoria para la Rebanada Vertical)
class LecturaRepository {
  constructor() {
    this.lecturas = [];
    this.currentId = 1;
  }

  save(datosLectura) {
    const nuevaLectura = {
      id: this.currentId++,
      epc: datosLectura.epc,
      lectorId: datosLectura.lectorId,
      fechaHora: datosLectura.fechaHora || new Date().toISOString(),
      ubicacion: datosLectura.ubicacion,
      rssi: datosLectura.rssi,
      creadoEn: new Date()
    };
    this.lecturas.push(nuevaLectura);
    return nuevaLectura;
  }

  findAll() {
    return this.lecturas;
  }
}

module.exports = new LecturaRepository();