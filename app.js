const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
const write=(key,val)=>{try{localStorage.setItem(key,JSON.stringify([...val]))}catch{}};
const favorites=new Set(read("world-lab-favorites")), selected=new Set(read("world-lab-selection"));
let catalog=[], backgrounds=[], fonts=[], effects=[], mode="plates", category="All", collection="All", query="", limit=48, palette="Dusk";
const mq=matchMedia("(prefers-reduced-motion: reduce)");
let motion=!mq.matches, visible=new Set(), last=0, raf=0, toastTimer;
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target)),{rootMargin:"80px"});
const keyOf=(item)=> ({plate:"p:",recipe:"r:",background:"b:",font:"f:",effect:"e:"}[item.type]||"r:")+item.id;
const recipes=[...RECIPES,...MOOD_RECIPES,...SHOPIFY_RECIPES].map(r=>({...r,type:"recipe",group:r.type,collection:r.collection||"Yugaantar"}));
const collectionOf=x=>x.collection||"Yugaantar";
function paint(ctx,id,time,motionOn){
  if(id.startsWith("mood-"))drawMoodScene(ctx,id,time,palette,motionOn);
  else if(id.startsWith("shop-"))drawShopScene(ctx,id,time,palette,motionOn);
  else drawScene(ctx,id,time,palette,motionOn);
}
const allItems=()=>[...recipes,...catalog,...backgrounds,...fonts,...effects];
const lookup=key=>allItems().find(x=>keyOf(x)===key);
const items=()=>mode==="scenes"?recipes:mode==="plates"?catalog:mode==="backgrounds"?backgrounds:
  mode==="fonts"?[...fonts,...effects]:allItems().filter(x=>favorites.has(keyOf(x)));
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),1700)}
async function copy(text){
  try{await navigator.clipboard.writeText(text)}
  catch{const a=el("textarea");a.value=text;a.style.position="fixed";a.style.opacity="0";document.body.append(a);a.select();const ok=document.execCommand("copy");a.remove();if(!ok){toast("Copy unavailable; select the prompt text.");return}}
  toast("Copied");
}
function draw(canvas,time=1.7){
  const ctx=canvas.getContext("2d");if(!ctx)return;
  paint(ctx,canvas.dataset.scene,time,motion);
}
function makeCanvas(item){
  const c=el("canvas");c.width=600;c.height=340;c.dataset.scene=item.id;c.setAttribute("aria-label",item.name+" animated preview");draw(c);observer.observe(c);return c;
}
function tick(ms){
  if(motion && ms-last>32){last=ms;for(const c of visible)if(c.isConnected){if(!c.dataset.scrub)draw(c,ms/1000)}else visible.delete(c)}
  raf=motion?requestAnimationFrame(tick):0;
}
function redraw(){document.querySelectorAll("canvas[data-scene]").forEach(c=>{
  if(c.dataset.scrub)paint(c.getContext("2d"),c.dataset.scene,Number(c.dataset.scrub),true);
  else draw(c,1.7);
})}
function setMotion(){
  $("motion").textContent=motion?"Pause motion":"Play motion";
  $("motion").setAttribute("aria-pressed",String(motion));redraw();
  if(motion&&!raf)raf=requestAnimationFrame(tick);
  if(!motion&&raf){cancelAnimationFrame(raf);raf=0}
}
function setMode(next){
  mode=next;category="All";limit=48;query="";$("search").value="";
  ["scenes","plates","backgrounds","fonts","saved"].forEach(n=>{$(n+"Tab").classList.toggle("active",n===mode);$(n+"Tab").setAttribute("aria-pressed",String(n===mode))});
  const studio=mode==="backgrounds"||mode==="fonts";
  if(studio){
    collection="All";
    document.querySelectorAll("[data-collection]").forEach(b=>{
      const active=b.dataset.collection==="All";b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));
    });
  }
  $("collection").hidden=studio;
  $("backupControls").hidden=mode!=="saved";
  $("specimenField").hidden=mode!=="fonts";
  $("previewSettings").hidden=mode!=="scenes"&&mode!=="saved";
  if($("previewSettings").hidden)$("previewSettings").open=false;
  $("search").placeholder=mode==="backgrounds"?"Search backgrounds or pages…":mode==="fonts"?"Search fonts or styles…":"Search artwork, scenes, or tools…";
  render();
}
function toggleFavorite(key){favorites.has(key)?favorites.delete(key):favorites.add(key);write("world-lab-favorites",favorites);render()}
function toggleSelect(key){selected.has(key)?selected.delete(key):selected.add(key);write("world-lab-selection",selected);render();updateTray()}
function updateTray(){
  for(const k of selected)if(!lookup(k))selected.delete(k);
  $("tray").hidden=!selected.size;$("trayCount").textContent=selected.size+" selected";
}
function icon(label,symbol,on,fn){
  const b=el("button","icon",symbol);b.type="button";b.title=label;b.setAttribute("aria-label",label);b.setAttribute("aria-pressed",String(on));b.onclick=fn;return b;
}
function plateImg(item){
  const img=el("img");img.src=item.thumb;img.alt=item.name;img.loading="lazy";img.decoding="async";return img;
}
function cardActions(item){
  const key=keyOf(item),actions=el("div","actions");
  actions.append(icon(favorites.has(key)?"Remove from saved":"Save reference",favorites.has(key)?"★":"☆",favorites.has(key),()=>toggleFavorite(key)),
    icon(selected.has(key)?"Remove from brief":"Add to brief",selected.has(key)?"✓":"＋",selected.has(key),()=>toggleSelect(key)));
  return actions;
}
function sample(item){
  const font=item.type==="effect"?fonts.find(f=>f.name===item.font):item;
  const wrap=el("div","sample-wrap"),txt=el("span","sample-text",$("specimen").value.trim()||"Mood Indigo");
  if(font){txt.style.fontFamily='"'+font.family+'", sans-serif';txt.style.fontWeight=item.weight||font.weight||400}
  if(item.type==="effect"){wrap.style.background=item.bg;Object.assign(txt.style,item.style)}
  wrap.append(txt);return wrap;
}
function studioCard(item){
  const a=el("article","card"), preview=el("button","preview studio-preview");
  preview.setAttribute("aria-label","Open "+item.name);
  if(item.type==="background"){
    if(item.kind==="video"||item.kind==="motion study"){
      const video=el("video");video.poster=item.preview||item.thumb;video.muted=true;video.loop=true;video.playsInline=true;video.preload="none";video.src=item.file;
      if(item.page==="Competitions")video.classList.add("banner-preview");
      if(item.name.includes("mobile"))video.classList.add("mobile-preview");
      const play=()=>{if(motion)video.play().catch(()=>{})};
      const stop=()=>{video.pause();if(video.readyState)video.currentTime=0};
      preview.onpointerenter=play;preview.onpointerleave=stop;preview.onfocus=play;preview.onblur=stop;
      preview.append(video);
    }else preview.append(plateImg(item));
    preview.append(el("span","badge",item.kind==="video"?"Video":item.kind==="motion study"?"Motion":"Still"));
  }else preview.append(sample(item));
  preview.onclick=()=>details(item);a.append(preview);
  const body=el("div","card-body"),info=el("div","card-info");
  info.append(el("h3","",item.name),el("p","",item.type==="background"?"Mood Indigo · "+item.page:item.type==="effect"?"Mood Indigo · Text effect":"Mood Indigo · "+item.category));
  body.append(info,cardActions(item));a.append(body);return a;
}
function card(item){
  if(["background","font","effect"].includes(item.type))return studioCard(item);
  const key=keyOf(item), isPlate=item.type==="plate", a=el("article","card");
  const preview=el("button","preview");preview.setAttribute("aria-label","Open "+item.name);
  preview.append(isPlate?plateImg(item):makeCanvas(item));
  if(isPlate&&item.media&&item.media!=="image")preview.append(el("span","badge",item.media));
  preview.onclick=()=>details(item);a.append(preview);
  const body=el("div","card-body"), info=el("div","card-info");
  const group=(isPlate?item.category:item.group).replace(/^Mood Indigo · |^Shopify · /,"");
  info.append(el("h3","",item.name),el("p","",collectionOf(item)+" · "+group));
  body.append(info,cardActions(item));a.append(body);return a;
}
function render(){
  const all=items().filter(x=>collection==="All"||collectionOf(x)===collection), groups=[...new Set(all.map(x=>x.type==="plate"?x.category:x.group))].sort();
  if(mode==="plates"){
    const order=["Hero layers","Stage","Maps","Mechanical scenes","Sky & atmosphere","Landmarks","Merch","Passes & badges","Identity & events","Other plates"];
    const featured=["hero-castle","hero-horizon-sakura","hero-cliff","hero-grass","hero-cloud-bank-sakura"];
    const rank=k=>featured.includes(k)?featured.indexOf(k):99;
    all.sort((a,b)=>(order.indexOf(a.category)+1||99)-(order.indexOf(b.category)+1||99)||rank(a.key)-rank(b.key)||a.key.localeCompare(b.key));
  }
  if(!groups.includes(category))category="All";
  const select=$("categorySelect");select.replaceChildren();
  for(const g of ["All",...groups]){
    const option=el("option","",g.replace(/^Mood Indigo · |^Shopify · /,""));
    option.value=g;select.append(option);
  }
  select.value=category;
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const filtered=all.filter(x=>(category==="All"||(x.type==="plate"?x.category:x.group)===category)&&terms.every(t=>[x.name,x.key,x.tech,x.summary,x.category,x.group,x.source,x.page,x.font,x.kind,collectionOf(x)].join(" ").toLowerCase().includes(t)));
  $("count").textContent=filtered.length+" "+({scenes:"scene recipes",plates:"art plates",backgrounds:"backgrounds",fonts:"font references",saved:"saved references"}[mode]);
  observer.disconnect();visible.clear();$("grid").replaceChildren();
  for(const item of filtered.slice(0,limit))$("grid").append(card(item));
  if(!filtered.length)$("grid").append(el("div","empty","No matching references. Try another search or category."));
  $("more").hidden=filtered.length<=limit;$("more").textContent="Load more ("+Math.max(0,filtered.length-limit)+")";
  const detailCanvas=$("detailBody").querySelector("canvas");if(detailCanvas&&$("detail").open)observer.observe(detailCanvas);
}
function promptFor(list,theme){
  return "Create an original website"+(theme.trim()?" for "+theme.trim():"")+". Use the following as technique and composition references only. Develop a distinct visual identity and use original or properly licensed assets.\n\n"+
    list.map((x,i)=> (i+1)+". "+x.name+" — "+(x.type==="plate"?"Visual reference: "+x.key+". Study its silhouette, palette and layer role; create a new plate.":x.type==="background"?"Background reference for "+x.page+" ("+x.kind+"). Create an original composition with similar motion and no overlaid UI.":x.type==="font"?"Typography reference: "+x.name+". Check licensing and choose a suitable face.":x.type==="effect"?"Typography treatment: "+x.name+". "+x.css:x.steps)).join("\n\n")+
    "\n\nPlan the layer stack, responsive composition and interaction states first. Include semantic content, keyboard controls, reduced motion, a static fallback and a performance budget. Explain how the layers and events connect.";
}
function downloadLink(path,name,label){
  const a=el("a","download-link",label);a.href=path;
  a.download=name.replace(/[^a-zA-Z0-9 _-]/g,"").trim().replace(/ +/g,"-")+"."+path.split(".").pop();
  return a;
}
function studioDetails(item,b){
  if(item.type==="background"){
    if(item.kind==="video"||item.kind==="motion study"){
      const video=el("video","media-player");video.src=item.file;video.poster=item.thumb;
      video.controls=true;video.loop=true;video.muted=true;video.playsInline=true;b.append(video);
    }else{
      const img=el("img","background-full");img.src=item.file;img.alt=item.name;b.append(img);
    }
    b.append(el("p","",item.page+" · "+(item.kind==="motion study"?"Motion study exported from source layers":item.kind==="video"?"Source video":item.kind==="frame"?"Frame extracted from source video":"Source image")),
      el("pre","","Source: "+item.source+"\nLocal study reference. Check rights before reuse."),
      downloadLink(item.file,item.page+"-"+item.name,"Download background"));
  }else{
    b.append(sample(item));
    const font=item.type==="effect"?fonts.find(f=>f.name===item.font):item;
    if(item.type==="effect"){
      const css=(font?'font-family: "'+font.name+'", sans-serif; font-weight: '+(item.weight||400)+'; ':'')+item.css;
      b.append(el("p","","Source: "+item.source),el("pre","",css));
      const copyCss=el("button","control","Copy CSS");copyCss.onclick=()=>copy(css);b.append(copyCss);
    }
    if(font){
      b.append(el("p","",font.license||"Check the font license before reuse."));
      if(font.file)b.append(downloadLink(font.file,font.name,"Download font file"));
    }
  }
}
function details(item){
  const b=$("detailBody");b.replaceChildren();
  b.append(el("h2","",item.name));
  if(["background","font","effect"].includes(item.type)){
    studioDetails(item,b);
  }else if(item.type==="plate"){
    if(item.collection==="Shopify clone"){
      const viewer=el("iframe","asset-viewer");viewer.src="shopify/index.html?id="+encodeURIComponent(item.id);viewer.title="Inspect "+item.name;b.append(viewer);
    }else if(item.media==="video"||item.media==="audio"){
      const media=el(item.media);media.src=item.plate;media.controls=true;media.preload="metadata";media.className="media-player";b.append(media);
    }else b.append(plateImg(item));
    b.append(el("p","",collectionOf(item)+" · "+(item.media&&item.media!=="image"?item.media:item.width+" × "+item.height)+" · "+item.category),
      el("pre","","Source: "+item.source+"\nVariants: "+item.variants.length+"\n"+(item.rights||"Local reference from Yugaantar; confirm rights before reuse.")));
    const full=el("a","","Open full plate ↗");full.href=item.plate;full.target="_blank";full.rel="noopener";b.append(full);
    const variants=el("details","field"), summary=el("summary","","Source variants");
    variants.append(summary,el("pre","",item.variants.join("\n")));b.append(variants);
  }else{
    const canvas=makeCanvas(item), scrub=el("label","field","Preview time · drag to explore"), range=el("input");
    range.type="range";range.min="0";range.max="100";range.value="17";
    range.oninput=()=>{canvas.dataset.scrub=String(Number(range.value)/10);paint(canvas.getContext("2d"),item.id,Number(range.value)/10,true)};
    scrub.append(range);b.append(canvas,scrub,el("p","",item.steps),el("pre","",item.tech+" · "+collectionOf(item)+" · "+item.source));
  }
  const actions=el("div","dialog-actions"), add=el("button","control","Add to brief"), cp=el("button","primary","Copy prompt");
  add.onclick=()=>{if(!selected.has(keyOf(item)))toggleSelect(keyOf(item));add.textContent="Added ✓"};
  cp.onclick=()=>copy(promptFor([item],""));actions.append(add,cp);b.append(actions);$("detail").showModal();
}
function openBrief(){
  $("theme").value="";
  const update=()=>{$("briefText").value=promptFor([...selected].map(lookup).filter(Boolean),$("theme").value)};
  $("theme").oninput=update;update();$("briefDialog").showModal();
}
["scenes","plates","backgrounds","fonts","saved"].forEach(n=>$(n+"Tab").onclick=()=>setMode(n));
$("search").oninput=e=>{query=e.target.value;limit=48;render()};
$("specimen").oninput=()=>document.querySelectorAll(".sample-text").forEach(n=>n.textContent=$("specimen").value.trim()||"Mood Indigo");
$("exportBackup").onclick=()=>{
  const data=JSON.stringify({version:1,favorites:[...favorites],selection:[...selected]},null,2);
  const url=URL.createObjectURL(new Blob([data],{type:"application/json"}));
  const link=el("a");link.href=url;link.download="living-world-saved.json";link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
$("importBackup").onclick=()=>$("backupFile").click();
$("backupFile").onchange=async e=>{
  const file=e.target.files[0];e.target.value="";if(!file)return;
  try{
    const data=JSON.parse(await file.text());
    if(data.version!==1||!Array.isArray(data.favorites)||!Array.isArray(data.selection))throw Error();
    const valid=k=>typeof k==="string"&&!!lookup(k);
    data.favorites.filter(valid).forEach(k=>favorites.add(k));
    data.selection.filter(valid).forEach(k=>selected.add(k));
    write("world-lab-favorites",favorites);write("world-lab-selection",selected);
    render();updateTray();toast("Saved items imported");
  }catch{toast("Could not read this library backup");}
};
$("palette").onchange=e=>{palette=e.target.value;redraw()};
$("categorySelect").onchange=e=>{category=e.target.value;limit=48;render()};
document.querySelectorAll("[data-collection]").forEach(b=>b.onclick=()=>{
  collection=b.dataset.collection;category="All";limit=48;
  document.querySelectorAll("[data-collection]").forEach(x=>{
    x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b));
  });render();
});
$("motion").onclick=()=>{motion=!motion;setMotion()};
mq.addEventListener("change",e=>{motion=!e.matches;setMotion()});
$("more").onclick=()=>{limit+=48;render()};
$("clear").onclick=()=>{selected.clear();write("world-lab-selection",selected);render();updateTray()};
$("brief").onclick=openBrief;$("copyBrief").onclick=()=>copy($("briefText").value);
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).close());
$("detail").addEventListener("close",()=>{const c=$("detailBody").querySelector("canvas");if(c){observer.unobserve(c);visible.delete(c)}$("detailBody").querySelectorAll("video,audio").forEach(m=>m.pause())});
setMotion();setMode("plates");
Promise.all([
  fetch("catalog.json").then(r=>{if(!r.ok)throw Error();return r.json()}),
  fetch("mood-studio/backgrounds.json").then(r=>r.json()),
  fetch("mood-studio/fonts.json").then(r=>r.json())
]).then(([data,b,f])=>{
  catalog=data.plates.map(p=>({...p,type:"plate"}));
  backgrounds=b.map(x=>({...x,type:"background",group:x.page,collection:"Mood Indigo"}));
  fonts=f.map(x=>({...x,type:"font",group:x.category,collection:"Mood Indigo"}));
  effects=MOOD_TYPE_EFFECTS.map((x,i)=>({...x,id:"mi-effect-"+i,type:"effect",group:"Text effects",collection:"Mood Indigo"}));
  updateTray();render();
}).catch(()=>toast("Library catalog could not be loaded. Start the local server."));
