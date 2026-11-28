'use strict';

function validarFecha(valor) {
  const esTexto = typeof valor === 'string';
  if (!esTexto || !Number.isFinite(Date.parse(valor))) return false;
  const fechaCanonica = new Date(valor).toISOString();
  return fechaCanonica === valor;
}

module.exports = { validarFecha };
