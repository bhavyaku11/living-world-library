// Export six second background studies. Requires Node 22+, Chrome and ImageMagick.
import {spawn,execFileSync} from "node:child_process";
import {mkdtemp,writeFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
const here=dirname(fileURLToPath(import.meta.url)),root=dirname(here);
const profile=await mkdtemp(join(tmpdir(),"mi-motion-"));
const server=spawn("python3",["serve.py","--port","18766"],{cwd:root,stdio:"ignore"});
const chrome=spawn(process.env.CHROME_PATH||"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",[
  "--headless=new","--no-first-run","--disable-background-networking","--disable-background-timer-throttling",
  "--disable-renderer-backgrounding","--remote-debugging-port=19228","--user-data-dir="+profile,"about:blank"
],{stdio:"ignore"});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  let target;
  for(let i=0;i<100;i++){
    try{target=await fetch("http://127.0.0.1:19228/json/new?about:blank",{method:"PUT"}).then(r=>r.json());if(target.webSocketDebuggerUrl)break}catch{}
    await wait(200);
  }
  if(!target?.webSocketDebuggerUrl)throw Error("Chrome unavailable");
  ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
  let serial=0;const pending=new Map();
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const [r,j]=pending.get(m.id);pending.delete(m.id);m.error?j(Error(m.error.message)):r(m.result)}};
  const send=(method,params={})=>new Promise((r,j)=>{const id=++serial;pending.set(id,[r,j]);ws.send(JSON.stringify({id,method,params}))});
  const evaluate=async(expression,awaitPromise=false)=>{
    const out=await send("Runtime.evaluate",{expression,awaitPromise,returnByValue:true});
    if(out.exceptionDetails)throw Error(out.exceptionDetails.text+" "+(out.exceptionDetails.exception?.description||""));
    return out.result.value;
  };
  await send("Page.enable");
  for(const scene of ["city-desktop","city-mobile","spotlight","home-sheet","iap-sheet"]){
    const url="http://127.0.0.1:18766/mood-studio/compose.html?scene="+scene;
    await send("Page.navigate",{url});
    let ready=false;
    for(let i=0;i<200;i++){try{ready=await evaluate("location.href==="+JSON.stringify(url)+" && window.ready===true")}catch{}if(ready)break;await wait(150)}
    if(!ready)throw Error("Scene did not load: "+scene);
    const result=await evaluate("window.recordScene()",true);
    await writeFile(join(here,"motion",scene+".webm"),Buffer.from(result.data,"base64"));
    const png=join(profile,scene+".png");await writeFile(png,Buffer.from(result.poster,"base64"));
    execFileSync("magick",[png,"-resize","480x320","-quality","85",join(here,"motion",scene+".webp")]);
    console.log("Exported",scene);
  }
} finally {
  ws?.close();chrome.kill();server.kill();await wait(500);await rm(profile,{recursive:true,force:true,maxRetries:3}).catch(()=>{});
}
