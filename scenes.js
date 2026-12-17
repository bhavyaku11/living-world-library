const RECIPES = [
  {id:"parallax", name:"Layered landscape", type:"Environment", tech:"CSS · Canvas · GSAP", source:"src/components/home/HeroSection.tsx", summary:"Depth planes, drifting details and scroll driven camera motion.", steps:"Separate original sky, horizon, middle ground and foreground into transparent plates. Anchor each plane in a shared coordinate system. Interpolate different offsets with scroll progress; keep text in a separate semantic layer."},
  {id:"lighting", name:"Stage lighting rig", type:"Lighting", tech:"WebGL2 · GLSL", source:"src/components/home/mountHouseLights.ts", summary:"A masked subject, moving beams and atmospheric light.", steps:"Prepare a licensed or original photo and aligned subject matte. Render a full screen quad, sample both textures, calculate light in screen coordinates and composite beams behind the matte. Drive uniforms from a timeline and provide a still fallback."},
  {id:"dither", name:"Ordered dither edge", type:"Texture", tech:"SVG · CSS masks", source:"src/components/SectionChrome.tsx", summary:"A crisp, stepped transition between two surfaces.", steps:"Generate a small threshold pattern as an SVG or canvas tile. Use it as a repeating alpha mask on an edge. Adjust density by row and use crisp pixels rather than a blurred gradient."},
  {id:"wheel", name:"Rotating wheel", type:"Mechanism", tech:"CSS · Trigonometry", source:"src/components/leaderboard/LeaderboardView.tsx", summary:"A rotating structure with upright, orbiting cabins.", steps:"Place cabin anchors at equal angular intervals on a circle. Rotate the parent and counter rotate cabin contents. Keep labels upright and add a static layout for reduced motion."},
  {id:"cylinder", name:"Cylindrical print", type:"Product", tech:"Canvas · Projection", source:"src/components/merch/MerchStage.tsx", summary:"A moving graphic projected onto a curved product surface.", steps:"Draw original artwork to an offscreen texture. For each visible screen column, invert the cylinder projection to find a texture coordinate, then draw the matching slice with a brightness falloff. Clip to the product silhouette."},
  {id:"map", name:"Isometric campus map", type:"Map", tech:"Leaflet · SVG · CSS", source:"src/components/map/CampusMapLeaflet.tsx", summary:"A navigable illustrated map with interactive place markers.", steps:"Define map coordinates independently of screen pixels. Render an original map image in a bounded coordinate space, place markers at matching coordinates, and connect selection to panels and camera movement. Reflow labels after zoom and resize."},
  {id:"cards", name:"Staggered card entrance", type:"Interface", tech:"GSAP · CSS", source:"src/lib/gsap-helpers.ts", summary:"Cards enter in sequence while retaining a usable layout.", steps:"Render content visibly by default. On entry, animate transform and opacity with a short stagger. Scope selectors to the section, clean up on unmount and skip motion when requested."},
  {id:"particles", name:"Particle field", type:"Atmosphere", tech:"Canvas · requestAnimationFrame", source:"src/components/AmbientCanvas.tsx", summary:"A seeded field of drifting stars and occasional streaks.", steps:"Seed particles once, update by elapsed time and draw in a single canvas. Resize for device pixel ratio, pause outside the viewport and render a still frame for reduced motion."}
];

const PALETTES = {
  "Dusk": ["#141b40","#373465","#855681","#efaa83","#9cdee1","#28325b","#16223e","#f4d89e"],
  "Lagoon": ["#092b39","#14545d","#328a88","#8bd4b7","#b6f0dc","#184659","#10333e","#f5d794"],
  "Solar": ["#382137","#77394c","#bf634f","#f9b374","#ffe4a4","#693b4d","#392a3d","#fff0c0"]
};

function drawScene(ctx, id, time, palette, motion) {
  const c = PALETTES[palette] || PALETTES.Dusk;
  const W=600, H=340, t=motion ? time : 1.7;
  const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
  const poly=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()};
  const circle=(x,y,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
  const line=(x,y,X,Y,col,w=2)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()};
  const rand=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  ctx.clearRect(0,0,W,H);
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,c[0]);g.addColorStop(.65,c[2]);g.addColorStop(1,c[3]);rect(0,0,W,H,g);
  if(id==="parallax") {
    // Original observatory landscape, composed from independent depth planes.
    for(let i=0;i<100;i++)rect(rand(i+2)*W,rand(i+90)*150,2,2,c[7]);
    const mx=432+Math.sin(t*.3)*3;
    circle(mx,72,42,c[3]);circle(mx,72,37,c[7]);
    ctx.globalAlpha=.3;
    for(let i=0;i<6;i++){let x=(i*123+t*3)%740-65,y=35+i%3*30;rect(x,y,48,3,c[4]);rect(x+8,y-3,28,3,c[4])}
    ctx.globalAlpha=1;
    for(let j=0;j<3;j++){
      const y=139+j*24, pts=[[-30,H]];
      for(let x=-30;x<=630;x+=6){let z=x+Math.sin(t*.4)*j*5;pts.push([x,y+Math.sin(z*.018+j*2)*(14+j*5)+Math.sin(z*.052+j)*8])}
      pts.push([630,H]);poly(pts,[c[2],c[5],c[1]][j]);
    }
    const ox=153+Math.sin(t*.4)*6,oy=181;
    poly([[ox-32,oy+14],[ox-26,oy-3],[ox+23,oy-3],[ox+33,oy+14]],c[6]);
    rect(ox-22,oy-10,44,16,c[5]);circle(ox,oy-10,19,c[4]);rect(ox-22,oy-10,44,12,c[5]);
    rect(ox-4,oy-25,4,16,c[7]);rect(ox-17,oy-4,5,6,c[7]);rect(ox+8,oy-4,5,6,c[7]);
    let lake=ctx.createLinearGradient(0,199,0,310);lake.addColorStop(0,c[2]);lake.addColorStop(1,c[5]);rect(0,201,W,139,lake);
    ctx.globalAlpha=.55;
    for(let i=0;i<35;i++){let y=205+i*3,x=mx+Math.sin(i*2+t)*12;rect(x-8-i*.45,y,16+i*.9,2,c[7])}
    ctx.globalAlpha=1;
    for(let i=0;i<60;i++)rect(rand(i+200)*W,204+rand(i+300)*112,3+rand(i+400)*17,1,i%3?c[2]:c[4]);
    const edge=[[-10,H],[-10,265]];
    for(let x=0;x<=620;x+=8)edge.push([x,288+Math.sin(x*.018+1)*15+Math.sin(x*.071)*4]);
    edge.push([620,H]);poly(edge,c[6]);
    for(let i=0;i<38;i++){let x=rand(i+500)*W,y=300+rand(i+550)*38,h=9+rand(i+600)*24;poly([[x,y-h],[x-h*.38,y],[x+h*.38,y]],i%3?c[6]:c[1])}
  } else if(id==="lighting") {
    rect(0,0,W,H,c[0]);rect(35,25,530,8,c[2]);
    for(let i=0;i<5;i++){
      let x=80+i*110, end=x+Math.sin(t*.8+i)*85;
      let grad=ctx.createLinearGradient(x,30,end,310);grad.addColorStop(0,c[7]);grad.addColorStop(1,"transparent");
      ctx.globalAlpha=.42;poly([[x-7,30],[x+7,30],[end+65,310],[end-65,310]],grad);ctx.globalAlpha=1;circle(x,28,8,c[7]);
    }
    circle(303,129,21,c[6]);poly([[280,153],[325,153],[341,230],[323,239],[319,308],[303,308],[299,242],[290,308],[272,308],[276,228],[264,222]],c[6]);
    line(325,174,350,208,c[6],14);line(350,208,362,167,c[6],9);
    for(let i=0;i<55;i++)circle(rand(i+30)*W,rand(i+90)*H,1,c[4]);
  } else if(id==="dither") {
    rect(0,0,W,H,c[6]);const m=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],s=7;
    for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s){
      let v=(y+Math.sin(x*.018+t*.4)*24-85)/165;
      if(v>m[((y/s)%4)*4+(x/s)%4]/16)rect(x,y,s,s,c[4]);
    }
  } else if(id==="wheel") {
    const x=300,y=147,r=95,a=t*.32;
    poly([[214,315],[300,148],[386,315]],c[5]);rect(198,311,204,12,c[6]);
    ctx.strokeStyle=c[7];ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();
    for(let i=0;i<8;i++){let q=a+i*Math.PI/4,X=x+r*Math.cos(q),Y=y+r*Math.sin(q);line(x,y,X,Y,c[4],3);line(X,Y,X,Y+11,c[7],3);rect(X-13,Y+11,26,17,c[3]);rect(X-9,Y+13,18,6,c[0]);}
    circle(x,y,12,c[7]);circle(x,y,5,c[1]);
  } else if(id==="cylinder") {
    const x0=190,y0=52,r=105,h=244;
    ctx.save();ctx.strokeStyle=c[4];ctx.lineWidth=16;ctx.beginPath();ctx.roundRect(377,100,57,123,25);ctx.stroke();ctx.restore();
    for(let x=-r;x<r;x+=2){
      let theta=Math.asin(x/r), u=((theta+t*.3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      let shade=.45+.55*Math.cos(theta);
      rect(x0+r+x,y0,2,h,c[2]);
      if(Math.sin(u*8)>0){rect(x0+r+x,y0+65,2,95,c[4]);rect(x0+r+x,y0+170,2,8,c[7]);}
      rect(x0+r+x,y0,2,h,"rgba(0,0,0,"+(1-shade)*.75+")");
    }
    ctx.fillStyle=c[7];ctx.beginPath();ctx.ellipse(x0+r,y0,r,14,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=c[0];ctx.beginPath();ctx.ellipse(x0+r,y0,r-9,8,0,0,Math.PI*2);ctx.fill();
  } else if(id==="map") {
    rect(0,0,W,H,c[5]);const iso=(x,y,z=0)=>[300+(x-y)*32,42+(x+y)*16-z*25];
    for(let d=0;d<10;d++)for(let x=0;x<6;x++){let y=d-x;if(y<0||y>5)continue;
      poly([iso(x,y),iso(x+1,y),iso(x+1,y+1),iso(x,y+1)],(x+y)%2?c[2]:c[3]);
      if(x>0&&y>0&&x<5&&y<5&&(x+y)%2===0){let z=1+rand(x*12+y)*1.7;
        poly([iso(x,y),iso(x+1,y),iso(x+1,y,z),iso(x,y,z)],c[5]);
        poly([iso(x+1,y),iso(x+1,y+1),iso(x+1,y+1,z),iso(x+1,y,z)],c[1]);
        poly([iso(x,y,z),iso(x+1,y,z),iso(x+1,y+1,z),iso(x,y+1,z)],c[4]);}
    }
    let p=iso(3,2,2.8+Math.sin(t*2)*.12);circle(p[0],p[1],8,c[7]);circle(p[0],p[1],3,c[0]);
  } else if(id==="cards") {
    for(let i=0;i<3;i++){let y=75+Math.max(0,1-((t*.5+i*.25)%2))*14,x=34+i*180;
      rect(x+5,y+6,160,196,c[0]);rect(x,y,160,196,c[5]);rect(x+10,y+10,140,87,[c[2],c[3],c[4]][i]);
      circle(x+80,y+54,22,c[7]);rect(x+12,y+113,110,7,c[4]);rect(x+12,y+130,133,5,c[2]);rect(x+12,y+143,90,5,c[2]);rect(x+12,y+163,58,20,c[3]);}
  } else if(id==="particles") {
    rect(0,0,W,H,c[0]);
    for(let i=0;i<145;i++){let x=(rand(i+4)*W+t*(2+rand(i+60)*8))%W,y=(rand(i+900)*H+t*2)%H,r=1+rand(i+20)*2;rect(x,y,r,r,i%4?c[4]:c[7]);}
    let x=(t*95)%760-80,y=80+(t*40)%220;line(x-52,y-24,x,y,c[4],3);circle(x,y,4,c[7]);
  }
}
