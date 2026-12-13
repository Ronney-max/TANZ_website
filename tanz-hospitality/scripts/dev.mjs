import { createServer } from 'vite';
import { createApi } from '../server/app.mjs';
const api=createApi();
await new Promise((resolve,reject)=>{api.once('error',reject);api.listen(0,'127.0.0.1',resolve)});
process.env.API_PROXY_TARGET=`http://127.0.0.1:${api.address().port}`;
let frontend;
try {
  frontend=await createServer({server:{port:Number(process.env.TANZ_DEV_PORT || 5184),open:process.argv.includes('--open')}});
  await frontend.listen();
  frontend.printUrls();
  console.log('TANZ frontend and API are running together. Press Ctrl+C to stop.');
} catch(error) {api.close();throw error;}
async function stop(){await frontend.close();api.close(()=>process.exit(0));}
for(const signal of ['SIGINT','SIGTERM'])process.once(signal,stop);
