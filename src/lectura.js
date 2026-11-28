'use strict';
const {validarEpc}=require('./epc'); const {validarLector}=require('./lector');
const {validarFecha}=require('./fecha'); const {validarRssi}=require('./rssi');
function esLectura(v) {
  return !!v && validarEpc(v.epc) && validarLector(v.lectorId) && validarFecha(v.fechaHora) && validarRssi(v.rssi) && typeof v.ubicacion==='string' && v.ubicacion.trim().length>0;
}
module.exports={esLectura};
