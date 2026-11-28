'use strict';
const http=require('node:http'); const {leerConfig}=require('./config'); const {crearRepositorio}=require('./repositorio'); const {registrar}=require('./logger'); const {esLectura}=require('./lectura');
async function leerJson(req) { let datos=''; for await(const c of req) { datos+=c; if(datos.length>16384) throw new Error('payload grande'); } return JSON.parse(datos); }
function responder(res,status,body){res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(body));}
function crearServidor(config,repo=crearRepositorio(config.recurso),log=registrar){
  return http.createServer(async(req,res)=>{
    const ruta=new URL(req.url,'http://localhost').pathname;
    try {
      if(req.method==='GET' && ruta==='/health'){await repo.salud();return responder(res,200,{estado:'ok',ambiente:config.ambiente});}
      if(req.method==='POST' && ruta==='/api/v1/lecturas'){
        let v;try{v=await leerJson(req);}catch{log('warn','registrar_lectura','json_invalido');return responder(res,400,{error:'JSON invalido'});}
        if(!esLectura(v)){log('warn','registrar_lectura','entrada_invalida');return responder(res,400,{error:'Lectura invalida'});}
        const {epc,lectorId,fechaHora,rssi,ubicacion}=v;
        const guardada=await repo.guardar({epc,lectorId,fechaHora,rssi,ubicacion});
        log('info','registrar_lectura','guardada');return responder(res,201,guardada);
      }
      if(req.method==='GET' && /^\/api\/v1\/lecturas\/[\w-]+$/.test(ruta)){const dato=await repo.buscar(ruta.split('/').pop());return responder(res,dato?200:404,dato||{error:'No encontrada'});}
      return responder(res,404,{error:'Ruta no encontrada'});
    }catch{log('error','procesar_peticion','servicio_no_disponible');return responder(res,503,{error:'Servicio no disponible'});}
  });
}
if(require.main===module){try{const cfg=leerConfig(process.env);const servidor=crearServidor(cfg);servidor.on('error',()=>{registrar('error','arranque','fallo');process.exitCode=1;});servidor.listen(cfg.puerto,'0.0.0.0',()=>registrar('info','arranque','listo'));process.on('SIGTERM',()=>servidor.close());}catch{registrar('error','arranque','configuracion_invalida');process.exitCode=1;}}
module.exports={crearServidor};
