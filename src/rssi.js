'use strict';

function validarRssi(valor) {
  const minimo = -100;
  const maximo = 0;
  return typeof valor === 'number' && valor >= minimo && valor <= maximo;
}

module.exports = { validarRssi };
