'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validarRssi } = require('../src/rssi.js');

test("acepta límites inclusivos", () => {
  assert.deepEqual([validarRssi(-100), validarRssi(0)], [true, true]);
});

test("rechaza valores inferiores al mínimo", () => {
  assert.equal(validarRssi(-101), false);
});

test("rechaza exceso y tipos no numéricos", () => {
  assert.deepEqual([validarRssi(1), validarRssi('-65'), validarRssi(NaN)], [false, false, false]);
});

