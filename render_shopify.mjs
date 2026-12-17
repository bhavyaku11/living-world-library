// Generate local thumbnails from the same WebGL viewer used by the gallery.
// Requires Node 22+, Chrome and ImageMagick. Run from any directory.
import {spawn, execFileSync} from 'node:child_process';
import {readFile, writeFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const profile = await mkdtemp(join(tmpdir(), 'world-lab-chrome-'));
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const server = spawn('python3', ['serve.py', '--port', '18765'], {cwd:root, stdio:'ignore'});
const browser = spawn(chrome, ['--headless=new', '--no-first-run', '--no-default-browser-check',
  '--disable-background-networking', '--enable-unsafe-swiftshader', '--use-angle=swiftshader',
  '--remote-debugging-port=19227', '--user-data-dir='+profile, 'about:blank'], {stdio:'ignore'});
const wait = ms => new Promise(r => setTimeout(r, ms));
let ws;
try {
  let target;
  for (let i=0;i<100;i++) {
    try { target = await fetch('http://127.0.0.1:19227/json/new?about:blank', {method:'PUT'}).then(r=>r.json()); if(target.webSocketDebuggerUrl) break; } catch {}
    await wait(200);
  }
  if (!target?.webSocketDebuggerUrl) throw Error('Chrome debugging endpoint unavailable');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
  let serial=0; const pending=new Map();
  ws.onmessage=e=>{const msg=JSON.parse(e.data);if(msg.id&&pending.has(msg.id)){const [resolve,reject]=pending.get(msg.id);pending.delete(msg.id);msg.error?reject(Error(msg.error.message)):resolve(msg.result)}};
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,[resolve,reject]);ws.send(JSON.stringify({id,method,params}))});
  const evaluate=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true})).result.value;
  await send('Page.enable');
  const manifest=JSON.parse(await readFile(join(root,'shopify/manifest.json'),'utf8'));
  for(const item of manifest) {
    await send('Page.navigate',{url:'http://127.0.0.1:18765/shopify/index.html?id='+item.id});
    let ready=false;
    for(let i=0;i<200;i++){
      const state=await evaluate('({ready:window.previewReady,error:window.previewError})');
      if(state?.error) throw Error(state.error);
      if(state?.ready){ready=true;break}
      await wait(150);
    }
    if(!ready) throw Error('Preview timed out: '+item.name);
    const data=await evaluate("document.querySelector('canvas').toDataURL('image/png').split(',')[1]");
    if(!data) throw Error('No canvas: '+item.name);
    const png=join(profile,item.id+'.png');
    await writeFile(png,Buffer.from(data,'base64'));
    execFileSync('magick',[png,'-quality','85',join(root,'thumbs',item.id+'.webp')]);
    console.log('Rendered',item.name);
  }
} finally {
  ws?.close(); browser.kill(); server.kill();
  await wait(500); await rm(profile,{recursive:true,force:true,maxRetries:3}).catch(()=>{});
}
