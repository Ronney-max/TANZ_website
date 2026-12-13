import { createServer } from 'node:http';
import { modules } from '../lib/modules.mjs';
import { menu, calculatePreview } from '../lib/pos-data.mjs';
export { menu };
export function createApi({allowedOrigins = [], production = false} = {}) {
  return createServer(async (request, response) => {
    const origin = request.headers.origin;
    response.setHeader('Content-Type','application/json; charset=utf-8');
    response.setHeader('X-Content-Type-Options','nosniff');
    response.setHeader('Vary','Origin');
    response.setHeader('Cache-Control','no-store');
    const send = (status, data) => { response.writeHead(status); response.end(JSON.stringify(data)); };
    const permitted = origin && (allowedOrigins.includes(origin) || (!production && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)));
    if (origin && !permitted) return send(403,{error:'Origin not allowed'});
    if (permitted) response.setHeader('Access-Control-Allow-Origin',origin);
    if (request.method === 'OPTIONS') {
      response.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
      response.setHeader('Access-Control-Allow-Headers','Content-Type');
      response.writeHead(204);response.end();return;
    }
    const path = new URL(request.url,'http://localhost').pathname;
    if (request.method === 'GET' && path === '/api/health') return send(200,{status:'ok'});
    if (request.method === 'GET' && path === '/api/modules') return send(200,{brand:'TANZ',project:'Hospitality',modules});
    if (request.method === 'GET' && path === '/api/pos/menu') return send(200,{currency:'KES',items:menu});
    if (request.method === 'POST' && path === '/api/pos/preview') {
      if (!request.headers['content-type']?.startsWith('application/json')) return send(415,{error:'Use application/json'});
      try {
        let body = '';let bytes=0;
        for await (const chunk of request) {bytes+=chunk.length;if(bytes>16384)return send(413,{error:'Request too large'});body+=chunk.toString();}
        const order=JSON.parse(body);
        return send(200,calculatePreview(order));
      } catch {return send(400,{error:'Invalid JSON request'});}
    }
    return send(404,{error:'Not found'});
  });
}
