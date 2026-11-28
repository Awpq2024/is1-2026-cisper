'use strict';
function crearRepositorio(recurso, transporte = fetch) {
  async function solicitar(ruta, opciones = {}) {
    const respuesta = await transporte(`${recurso}${ruta}`, { ...opciones, signal: AbortSignal.timeout(3000) });
    if (!respuesta.ok) throw new Error('Servicio de respaldo no disponible');
    return respuesta.json();
  }
  return { guardar: lectura => solicitar('/lecturas', {method:'POST', headers:{'content-type':'application/json'},body:JSON.stringify(lectura)}), buscar: id => solicitar(`/lecturas/${encodeURIComponent(id)}`), salud: () => solicitar('/health') };
}
module.exports = { crearRepositorio };
