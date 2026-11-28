'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validarLector } = require('../src/lector.js');

test("acepta identificador de lector", () => {
  assert.equal(validarLector('L-01'), true);
});

test("rechaza identificador vacío", () => {
  assert.equal(validarLector(''), false);
});

test("rechaza espacios y tipos no textuales", () => {
  assert.deepEqual([validarLector('   '), validarLector(123)], [false, false]);
});

