// Text-free studies of the source background motion. Source UI is never drawn.
const catalog=await fetch("./motion-sources.json").then(r=>r.json());
const id=new URLSearchParams(location.search).get("scene");
const canvas=document.querySelector("#stage"), ctx=canvas.getContext("2d");
const W=canvas.width,H=canvas.height;
const image=src=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src="../"+src});
const images=Object.fromEntries(await Promise.all(Object.entries(catalog).map(async ([key,path])=>[key,await image(path)])));
function cover(c,img,x,y,w,h){
  const s=Math.max(w/img.width,h/img.height), dw=img.width*s,dh=img.height*s;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);c.restore();
}
const layer=document.createElement("canvas");layer.width=W;layer.height=H;const lc=layer.getContext("2d");
function render(t){
  const p=(1-Math.cos(t*Math.PI*2))/2;
  ctx.clearRect(0,0,W,H);ctx.fillStyle="#22133a";ctx.fillRect(0,0,W,H);
  if(id==="city-desktop"||id==="city-mobile"){
    const mob=id==="city-mobile", bg=images[mob?"cityMob":"cityDesk"];
    cover(ctx,bg,0,0,W,H);
    const h=H*.32, w=h*images.monuments.width/images.monuments.height;
    const x=-(t*w);
    ctx.save();ctx.globalCompositeOperation="multiply";ctx.globalAlpha=.9;
    for(let xx=x-w;xx<W;xx+=w)ctx.drawImage(images.monuments,xx,H-h,w,h);
    ctx.restore();
  }else if(id==="spotlight"){
    ctx.save();ctx.filter="brightness(.32)";cover(ctx,images.spot,0,0,W,H);ctx.restore();
    lc.clearRect(0,0,W,H);lc.globalCompositeOperation="source-over";cover(lc,images.spot,0,0,W,H);
    const x=W*(.5+.32*Math.sin(t*Math.PI*2)),y=H*(.48+.25*Math.cos(t*Math.PI*2));
    const mask=lc.createRadialGradient(x,y,0,x,y,H*.24);
    mask.addColorStop(0,"#fff");mask.addColorStop(.4,"#ffffff8c");mask.addColorStop(1,"#ffffff00");
    lc.globalCompositeOperation="destination-in";lc.fillStyle=mask;lc.fillRect(0,0,W,H);lc.globalCompositeOperation="source-over";
    ctx.drawImage(layer,0,0);
    const glow=ctx.createRadialGradient(x,y,0,x,y,H*.09);
    glow.addColorStop(0,"#ffd23f45");glow.addColorStop(1,"#ffd23f00");
    ctx.fillStyle=glow;ctx.fillRect(x-H*.09,y-H*.09,H*.18,H*.18);
  }else if(id==="home-sheet"){
    const im=images.home, h=W*im.height/im.width, offset=p*Math.max(0,h-H);
    ctx.drawImage(im,0,-offset,W,h);
  }else if(id==="iap-sheet"){
    const scale=W/1920,offset=p*(13696*scale-H);
    const draw=(key,y,h,alpha=1,blend="source-over",flip=false)=>{
      const top=y*scale-offset, height=h*scale;if(top>H||top+height<0)return;
      ctx.save();ctx.globalAlpha=alpha;ctx.globalCompositeOperation=blend;
      if(flip){ctx.translate(0,top+height);ctx.scale(1,-1);cover(ctx,images[key],0,0,W,height)}
      else cover(ctx,images[key],0,top,W,height);ctx.restore();
    };
    draw("iapHero",0,1080);draw("iapBg",1073,12621,.6,"hard-light");
    draw("iapWall",6281,2560,.08,"hard-light");draw("iapWall2",8840,2559,.08,"hard-light");
    for(const y of [1073,3633])draw("iapStripe",y,2560,.02,"hard-light");
    for(const y of [1073,3633])draw("iapPoster",y,2523,.05,"hard-light");
    draw("iapMono",1073,12624,1,"multiply",true);
  }
}
window.recordScene=async()=>{
  const stream=canvas.captureStream(24);
  const type=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm";
  const recorder=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:4500000});
  const chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  const done=new Promise(resolve=>recorder.onstop=resolve);
  render(0);const poster=canvas.toDataURL("image/png").split(",")[1];
  recorder.start();
  await new Promise(resolve=>{
    const start=performance.now();
    function frame(now){const t=Math.min(1,(now-start)/6000);render(t);if(t<1)requestAnimationFrame(frame);else resolve()}
    requestAnimationFrame(frame);
  });
  recorder.stop();await done;stream.getTracks().forEach(t=>t.stop());
  const blob=new Blob(chunks,{type:"video/webm"});
  const data=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(",")[1]);reader.readAsDataURL(blob)});
  return {poster,data};
};
render(0);window.ready=true;document.querySelector("#status").textContent="Ready: "+id;
