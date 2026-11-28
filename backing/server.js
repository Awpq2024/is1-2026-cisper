'use strict';
// Servicio de respaldo DEMOSTRATIVO: archivo persistente exclusivamente en este servicio.
const http=require('node:http');const fs=require('node:fs/promises');const {randomUUID}=require('node:crypto');
const archivo=process.env.STORE_FILE;const puerto=Number(process.env.STORE_PORT);if(!archivo||!Number.isInteger(puerto)||puerto<1||puerto>65535)throw new Error('Configurar STORE_FILE y STORE_PORT');
async function iniciar(){await fs.mkdir(require('node:path').dirname(archivo),{recursive:true});await fs.appendFile(archivo,'');http.createServer(async(req,res)=>{
 const enviar=(s,v)=>{res.writeHead(s,{'content-type':'application/json'});res.end(JSON.stringify(v));};
 try{if(req.method==='GET'&&req.url==='/health')return enviar(200,{ok:true});
 if(req.method==='POST'&&req.url==='/lecturas'){let raw='';for await(const c of req){raw+=c;if(raw.length>16384)return enviar(413,{error:'Payload grande'});}const lectura=JSON.parse(raw);const dato={...lectura,id:randomUUID()};await fs.appendFile(archivo,JSON.stringify(dato)+'\n',{flush:true});return enviar(201,dato);}
 if(req.method==='GET'&&req.url.startsWith('/lecturas/')){const id=req.url.split('/').pop();const lineas=(await fs.readFile(archivo,'utf8')).split('\n').filter(Boolean);return enviar(200,lineas.map(linea=>JSON.parse(linea)).find(x=>x.id===id)||null);}
 return enviar(404,{error:'Ruta desconocida'});}catch{return enviar(503,{error:'Respaldo no disponible'});}
 }).listen(puerto,'0.0.0.0',()=>console.log('respaldo listo'));}iniciar().catch(()=>{console.error('respaldo no disponible');process.exitCode=1;});
