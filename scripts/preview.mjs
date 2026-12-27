import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { localStorage } from './local-storage.mjs';
import worker from '../dist/server/index.js';
const env=localStorage();
const port=Number(process.env.PORT||3000);
createServer(async (req,res)=>{
  try {
    const host=req.headers.host;
    const init={method:req.method,headers:{...req.headers,'oai-authenticated-user-id':'local-preview'}};
    if(!['GET','HEAD'].includes(req.method)){init.body=Readable.toWeb(req);init.duplex='half';}
    const path=new URL(req.url,'http://'+host);
    const origin=req.headers.origin;
    if(origin&&new URL(origin).host===host)path.protocol=new URL(origin).protocol;
    const result=await worker.fetch(new Request(path,init),env);
    res.writeHead(result.status,Object.fromEntries(result.headers));
    if(result.body)Readable.fromWeb(result.body).pipe(res);else res.end();
  } catch(error) {
    console.error(error.message);
    res.writeHead(500);
    res.end('Preview error');
  }
}).listen(port,'0.0.0.0',()=>console.log('Local: http://localhost:'+port));
