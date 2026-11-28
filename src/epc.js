'use strict';

function validarEpc(valor) {
  const patronHexadecimal = /^[0-9a-f]+$/i;
  return typeof valor === 'string' && patronHexadecimal.test(valor);
}

module.exports = { validarEpc };
