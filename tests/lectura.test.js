// Prueba de Integración Automatizada
const request = require('supertest');
const app = require('../src/app');

describe('Prueba de Integración: Rebanada Vertical POST /api/v1/lecturas', () => {
  it('Debe registrar una lectura RFID exitosamente y retornar HTTP 201', async () => {
    const payloadPrueba = {
      epc: '300833B2DDD9014000000001',
      lectorId: 1,
      fechaHora: '2026-08-27T10:30:00Z',
      ubicacion: 'Almacén A',
      rssi: -52.5
    };

    const response = await request(app)
      .post('/api/v1/lecturas')
      .send(payloadPrueba)
      .set('Accept', 'application/json');

    // Validación de código 201 Created y atributos devueltos
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.epc).toBe(payloadPrueba.epc);
    expect(response.body.lectorId).toBe(payloadPrueba.lectorId);
  });
});