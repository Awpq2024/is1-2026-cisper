'use strict';
function leerConfig(env) {
  const puerto = Number(env.PORT);
  if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) throw new Error('PORT invalido');
  if (!env.APP_ENV || !/^[a-zA-Z0-9_-]+$/.test(env.APP_ENV)) throw new Error('APP_ENV invalido');
  let recurso;
  try { recurso = new URL(env.STORE_URL); } catch { throw new Error('STORE_URL invalido'); }
  if (!['http:', 'https:'].includes(recurso.protocol) || recurso.username || recurso.password || recurso.search || recurso.hash || recurso.pathname !== '/') throw new Error('STORE_URL invalido');
  return { puerto, ambiente: env.APP_ENV, recurso: recurso.origin };
}
module.exports = { leerConfig };
