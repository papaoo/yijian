// Local development preview for the existing Cubit-based mini-game.
// Node 18+, no third-party dependencies. Binds only to localhost.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const port = +(process.env.YIJIAN_PORT || 5173);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.ogg':'audio/ogg','.wav':'audio/wav','.glb':'model/gltf-binary'};
http.createServer((req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405);return res.end('Method not allowed');}
  try {
    const name = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = name === '/' ? '/mini-game/index.html' : name;
    const candidate = path.resolve(root, '.' + rel);
    if (candidate !== root && !candidate.startsWith(root + path.sep)) {res.writeHead(403);return res.end('Forbidden');}
    let file = candidate;
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file,'index.html');
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD')return res.end();
    fs.createReadStream(file).pipe(res);
  } catch (err) {res.writeHead(400);res.end('Invalid request');}
}).listen(port,'127.0.0.1',()=>console.log('一箭又一面 local preview: http://127.0.0.1:'+port+'/mini-game/'));
