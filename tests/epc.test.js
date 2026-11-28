'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validarEpc } = require('../src/epc.js');

test("acepta EPC hexadecimal", () => {
  assert.equal(validarEpc('A1B2'), true);
});

test("rechaza EPC vacío", () => {
  assert.equal(validarEpc(''), false);
});

test("rechaza caracteres no hexadecimales", () => {
  assert.deepEqual([validarEpc('G1'), validarEpc(null)], [false, false]);
});

