const SHOPIFY_RECIPES = [
  {id:"shop-rail",name:"Scroll camera flight",type:"Environment",tech:"Three.js · Theatre.js",source:"src/three/TheatreContext.tsx",summary:"A camera travels through a staged 3D composition.",steps:"Author a camera position, target and field of view along a timeline. Map scroll to a bounded sequence position and keep a separate intro offset. Smooth pointer gaze with delta based damping; give reduced motion users a fixed composition."},
  {id:"shop-portal",name:"Luminous scene portal",type:"Lighting",tech:"WebGL · GLSL · Render targets",source:"src/three/PostProcessingPipeline.tsx",summary:"Two scenes meet along a noisy, glowing edge.",steps:"Render each original scene to its own target during the handoff. Project a world anchor into screen space, calculate aspect corrected distance, perturb the threshold with noise and blend the textures. Add a narrow HDR edge before bloom."},
  {id:"shop-dissolve",name:"Organic material dissolve",type:"Texture",tech:"GLSL · PBR materials",source:"src/three/DissolveMaterial.ts",summary:"An uneven cutout reveals a mesh with a bright rim.",steps:"Sample coherent noise in world space and compare it to a visibility threshold. Discard fragments below the threshold and brighten a narrow band above it. Combine loading and timeline visibility. Preserve the source material maps."},
  {id:"shop-points",name:"Drifting light particles",type:"Atmosphere",tech:"Three.js · Vertex shaders",source:"src/three/Particles.tsx",summary:"Seeded points drift and blink at different depths.",steps:"Generate seeded positions and per particle attributes once. Animate drift, size and blink with shader uniforms. Use soft point sprites and limit count and pixel ratio. Pause rendering when hidden."},
  {id:"shop-studio",name:"Studio light study",type:"Lighting",tech:"PBR · Environment maps",source:"src/three/Environment.tsx",summary:"A material responds to a studio environment and light.",steps:"Prepare a licensed HDR environment and a physically based material with roughness and metalness. Set environment rotation and intensity independently from the background. Use a restrained bloom pass for bright highlights."},
  {id:"shop-noise",name:"Seamless noise field",type:"Texture",tech:"Perlin · FBM · DataTexture",source:"src/three/noiseTexture.ts",summary:"Layered noise creates a continuous organic surface.",steps:"Generate periodic gradient noise with a deterministic seed. Sum octaves with rising frequency and falling amplitude. Wrap the texture at its edges and sample it for animated masks or surface distortion."}
].map(r=>({...r,collection:"Shopify clone"}));

function drawShopScene(ctx,id,time,palette,motion){
  const colors=PALETTES[palette]||PALETTES.Dusk, t=motion?time:1.7;
  const W=600,H=340, box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const poly=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
  const rand=i=>{let n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
  const circle=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
  const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,colors[0]);bg.addColorStop(1,colors[1]);box(0,0,W,H,bg);
  if(id==="shop-points"||id==="shop-noise"){
    for(let i=0;i<1800;i++){
      const x=rand(i+1)*W,y=rand(i+700)*H;
      if(id==="shop-points"){
        const z=rand(i+1500), a=.25+.65*(.5+.5*Math.sin(t*(1+z)+i));
        ctx.globalAlpha=a;circle((x+t*(3+z*12))%W,(y+Math.sin(t*.6+i)*8+H)%H,.6+z*2.3,colors[7]);
      }else{
        const n=(Math.sin(x*.035+Math.sin(y*.03+t)*2)+Math.cos(y*.045+x*.015+t*.3)+2)/4;
        ctx.globalAlpha=.3+n*.7;box(x,y,12,12,colors[n>.65?4:n>.35?2:5]);
      }
    }ctx.globalAlpha=1;return;
  }
  if(id==="shop-portal"||id==="shop-dissolve"){
    const r=55+105*(.5+.5*Math.sin(t*.85)),cx=285,cy=164;
    for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){
      const d=Math.hypot((x-cx)*.8,y-cy)+Math.sin(x*.07+t)*8+Math.cos(y*.09-t)*7;
      const inside=d<r, edge=Math.abs(d-r)<5;
      const stripe=(Math.sin(x*.035+y*.07+t)+1)/2;
      box(x,y,4,4,edge?colors[7]:inside?colors[stripe>.65?4:5]:colors[stripe>.6?2:0]);
    }return;
  }
  const phase=.5+.5*Math.sin(t*.65),project=(x,y,z)=>{
    const depth=z+5-phase*1.4;return [300+x*220/depth,166+y*220/depth];
  };
  for(let z=12;z>=0;z-=2){
    const s=1.1, x=Math.sin(z*.8)*1.6, y=.2;
    const a=project(x-s,y-s,z),b=project(x+s,y-s,z),c=project(x+s,y+s,z),d=project(x-s,y+s,z);
    const e=project(x-s,y-s,z+1.2),f=project(x+s,y-s,z+1.2),g=project(x+s,y+s,z+1.2);
    poly([a,e,f,b],colors[4]);poly([b,f,g,c],colors[1]);
    if(id==="shop-studio"){
      const grad=ctx.createLinearGradient(a[0],a[1],c[0],c[1]);grad.addColorStop(0,colors[7]);grad.addColorStop(.24,colors[3]);grad.addColorStop(.5,colors[5]);grad.addColorStop(.68,colors[4]);grad.addColorStop(1,colors[0]);poly([a,b,c,d],grad);
    }else{poly([a,b,c,d],colors[2]);ctx.strokeStyle=colors[7];ctx.lineWidth=2;ctx.stroke()}
  }
}
