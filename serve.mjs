// SPDX-License-Identifier: GPL-3.0-or-later
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),port=Number(process.env.PORT||4173);
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.md':'text/plain'};
const publicDirs=['src/','content/','schemas/','screenshots/','assets/atelier/'];
http.createServer(async(req,res)=>{try{const name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1)||'index.html';if(!['index.html','favicon.svg'].includes(name)&&!publicDirs.some(d=>name.startsWith(d)))throw Error();const full=path.resolve(root,name);if(!full.startsWith(root+path.sep)||name.split('/').some(x=>x.startsWith('.')))throw Error();const data=await fs.readFile(full);res.writeHead(200,{'Content-Type':(mime[path.extname(full)]||'application/octet-stream')+'; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(data)}catch{res.writeHead(404);res.end('Not found')}}).listen(port,'127.0.0.1',()=>console.log('Interactive English Vocabulary: http://127.0.0.1:'+port));
