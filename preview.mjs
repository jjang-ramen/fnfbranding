import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root=resolve('.');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');
    const path=resolve(root,'.'+decodeURIComponent(url.pathname));
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403).end();return;}
    let file=path;
    if((await stat(path)).isDirectory()){
      if(!url.pathname.endsWith('/')){
        res.writeHead(301,{Location:url.pathname.replace(/^\/+/, '/')+'/'+url.search}).end();
        return;
      }
      file=resolve(path,'index.html');
    }
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(body);
  } catch {res.writeHead(404).end('Not found');}
}).listen(4174,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4174'));
