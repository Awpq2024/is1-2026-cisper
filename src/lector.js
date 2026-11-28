'use strict';

function validarLector(valor) {
  const esTexto = typeof valor === 'string';
  return esTexto && valor.trim().length > 0;
}

module.exports = { validarLector };
