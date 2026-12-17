const MOOD_RECIPES=[
  {id:"mood-video",name:"Cinematic video hero",type:"Environment",tech:"HTML video · Framer Motion",source:"src/pages/Home/HeroVideo.jsx",summary:"A full bleed video behind outlined, animated display type.",steps:"Place an original or licensed muted video in a fixed aspect stage. Use object-fit cover and separate semantic text and CTA layers. Pick a portrait crop for phones, animate text with a short stagger, and provide a poster and pause control."},
  {id:"mood-collage",name:"Scroll collage",type:"Environment",tech:"GSAP · ScrollTrigger",source:"src/pages/Home/EmotionAndCcp.jsx",summary:"Oversized art crosses a scrolling editorial surface.",steps:"Compose transparent foreground art and a repeated background in a shared stage. Move the art with a scoped scroll timeline and rotate an independent ornament. Use separate phone anchors and cap travel to avoid clipping text."},
  {id:"mood-carousel",name:"Spatial testimonial carousel",type:"Interface",tech:"Canvas preview · CSS 3D",source:"src/pages/Home/FaqAndTestimonials.jsx",summary:"Cards orbit in depth with drag, snapping and active state.",steps:"Place cards on a virtual ring. Derive x = r sin(angle), z = r cos(angle) - r, and rotate each card to face the viewer. Smooth toward a target angle, snap to the nearest card after dragging, and use a horizontal swipe track on phones."},
  {id:"mood-menu",name:"Staggered slide menu",type:"Interface",tech:"GSAP · React",source:"src/components/StaggeredMenu.jsx",summary:"Color panels slide in ahead of staggered navigation labels.",steps:"Build a panel and decorative sheets outside the viewport. Animate sheets in sequence, slide the panel into place, then stagger labels and social links. Keep aria-expanded and focus behavior tied to the open state; cancel competing timelines."},
  {id:"mood-stamp",name:"Travel stamp grid",type:"Texture",tech:"SVG · CSS · Framer Motion",source:"src/pages/Multicities/MulticitiesPage.jsx",summary:"Perforated cards connect places to a detail dialog.",steps:"Make a reusable stamp frame with a perforated edge and a clipped image area. Render a typed list of places, animate entry lightly and open a dialog with details. Preserve keyboard navigation and scale the grid for phones."},
  {id:"mood-vinyl",name:"Audio turntable",type:"Atmosphere",tech:"GSAP · HTML audio",source:"src/pages/Home/StatsAndAnthem.jsx",summary:"A record spins while its audio is playing.",steps:"Bind an accessible play button to an audio element. Rotate a separate record layer only while playback succeeds, pause it when offscreen, and synchronize the icon with media events. Provide a still reduced motion state."}
].map(r=>({...r,collection:"Mood Indigo"}));

function drawMoodScene(ctx,id,time,palette,motion){
  const c=PALETTES[palette]||PALETTES.Dusk,t=motion?time:1.7,W=600,H=340;
  const box=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
  const circ=(x,y,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
  const poly=(p,col)=>{ctx.fillStyle=col;ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
  ctx.clearRect(0,0,W,H);
  let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,c[0]);bg.addColorStop(.5,c[1]);bg.addColorStop(1,c[3]);box(0,0,W,H,bg);
  if(id==="mood-video"){
    for(let j=0;j<7;j++){let y=30+j*50;ctx.beginPath();ctx.moveTo(-20,H);for(let x=-20;x<630;x+=6)ctx.lineTo(x,y+Math.sin(x*.016+t*.8+j)*23);ctx.lineTo(630,H);ctx.fillStyle=c[1+j%4];ctx.globalAlpha=.35;ctx.fill()}ctx.globalAlpha=1;
    ctx.font="900 65px system-ui";ctx.lineWidth=8;ctx.strokeStyle=c[0];ctx.strokeText("NIGHT",52,148);ctx.fillStyle=c[7];ctx.fillText("NIGHT",52,148);
    ctx.strokeText("ARCHIVE",52,213);ctx.fillText("ARCHIVE",52,213);box(55,232,102,26,c[3]);
    box(480,290,78,3,c[4]);box(480,290,78*((t*.12)%1),3,c[7]);
  }else if(id==="mood-collage"){
    for(let y=0;y<H;y+=24)for(let x=0;x<W;x+=24){ctx.globalAlpha=.22;box(x,y,2,2,c[7])}ctx.globalAlpha=1;
    ctx.save();ctx.translate(408,145+Math.sin(t*.6)*18);ctx.rotate(t*.25);
    for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);poly([[0,0],[20,-15],[87,-5],[34,12]],c[i%2?4:3])}circ(0,0,15,c[0]);ctx.restore();
    poly([[75,310],[165,95],[205,72],[240,87],[208,113],[171,228],[250,190],[282,228],[207,292],[143,318]],c[6]);
    poly([[91,295],[159,220],[219,206],[247,243],[202,286],[144,312]],c[3]);
    ctx.font="900 36px system-ui";ctx.fillStyle=c[7];ctx.fillText("CULTURE",28,53);
  }else if(id==="mood-carousel"){
    for(let i=4;i>=-4;i--){let a=i*Math.PI/4+t*.22,cos=Math.cos(a);if(cos<-.12)continue;
      let x=300+Math.sin(a)*220,y=170,scale=.68+cos*.32;
      ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.transform(1,0,-Math.sin(a)*.22,1,0,0);
      box(-75,-88,150,176,c[0]);box(-72,-85,144,170,c[i%2?2:5]);circ(0,-39,23,c[4]);
      box(-50,1,100,6,c[7]);box(-50,18,87,4,c[4]);box(-50,30,69,4,c[4]);ctx.restore();
    }
  }else if(id==="mood-menu"){
    box(0,0,W,H,c[6]);let p=Math.min(1,Math.max(0,(Math.sin(t*1.5)+1)/2));
    for(let i=0;i<3;i++)box(600-(230+i*18)*p,0,230+i*18,H,c[2+i]);
    box(600-230*p,0,230,H,c[0]);
    for(let i=0;i<5;i++){let a=Math.max(0,Math.min(1,p*2-i*.13));box(620-225*p,48+i*49+20*(1-a),155*a,9,c[7])}
    box(32,35,90,4,c[4]);box(32,45,56,4,c[4]);
  }else if(id==="mood-stamp"){
    for(let i=0;i<3;i++){
      let x=35+i*186,y=65+Math.sin(t*.7+i)*4;
      box(x,y,164,210,c[7]);
      for(let j=0;j<11;j++){circ(x+j*16,y,3,c[1]);circ(x+j*16,y+210,3,c[1])}
      for(let j=0;j<12;j++){circ(x,y+j*18,3,c[1]);circ(x+164,y+j*18,3,c[1])}
      box(x+12,y+15,140,146,c[2+i]);poly([[x+20,y+149],[x+60,y+65],[x+91,y+108],[x+125,y+51],[x+145,y+149]],c[5]);
      box(x+17,y+175,91,6,c[6]);box(x+17,y+187,59,4,c[5]);
    }
  }else if(id==="mood-vinyl"){
    box(0,250,W,90,c[6]);ctx.save();ctx.translate(300,163);ctx.rotate(t*.8);
    circ(0,0,133,c[0]);for(let r=120;r>40;r-=8){ctx.strokeStyle=c[5];ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke()}
    circ(0,0,39,c[3]);circ(0,0,8,c[0]);box(0,-30,4,15,c[7]);ctx.restore();
    box(477,125,63,30,c[4]);poly([[497,140],[497,121],[520,140],[497,159]],c[0]);
  }
}
