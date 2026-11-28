'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validarFecha } = require('../src/fecha.js');

test("acepta instante ISO UTC", () => {
  assert.equal(validarFecha('2026-11-27T12:00:00.000Z'), true);
});

test("rechaza fecha ilegible", () => {
  assert.deepEqual([validarFecha('ayer'), validarFecha(null)], [false, false]);
});

test("rechaza fecha inexistente normalizada", () => {
  assert.equal(validarFecha('2026-02-30T12:00:00.000Z'), false);
});

