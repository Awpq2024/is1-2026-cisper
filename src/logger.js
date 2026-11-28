'use strict';
function registrar(nivel, operacion, resultado, salida = console.log) {
  salida(JSON.stringify({ momento: new Date().toISOString(), nivel, operacion, resultado }));
}
module.exports = { registrar };
