/* ================= MOTEUR, MONDE ET MODÈLES ================= */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const angDiff=(a,b)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
let seed=11;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const store={get(k,d){try{const v=localStorage.getItem('etoiles.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('etoiles.'+k,JSON.stringify(v))}catch(e){}}};
// crochets pour les essais automatiques : chaque fichier y ajoute ses objets (jeuTest), l'ensemble devient window.__game une fois le jeu prêt
const JEU_TEST={};const jeuTest=o=>{Object.defineProperties(JEU_TEST,Object.getOwnPropertyDescriptors(o))};
// Le monde à construire (Mars, la Lune, la Terre, les anneaux de Saturne ou un lieu sur gabarit) est choisi au chargement d'après la sauvegarde : un seul monde en mémoire à la fois.
const LIEU_ID=(store.get('save',{})||{}).world;
const ICI=typeof LIEU_ID==='string'&&LIEUX_DEF[LIEU_ID]||null;// la fiche du lieu sur gabarit où l'on est (src/l00_lieux.js), ou null sur les quatre mondes d'origine
const WORLD=ICI?LIEU_ID:(w=>w==='lune'||w==='terre'||w==='saturne'?w:'mars')(LIEU_ID);
// SAT : les vrais anneaux de Saturne. IS_SAT : un monde de l'espace sans camp ni cristaux de mission, Saturne ou un lieu sur gabarit.
const SAT=WORLD==='saturne';
const IS_MOON=WORLD==='lune',IS_EARTH=WORLD==='terre',IS_MARS=WORLD==='mars',IS_SAT=SAT||!!ICI;
// une valeur par monde ; sans 4e valeur, les anneaux de Saturne (monde de l’espace, sans air) reprennent celle de la Lune
const WV=(mars,lune,terre,sat)=>IS_SAT?(sat===undefined?lune:sat):IS_MOON?lune:IS_EARTH?terre:mars;
const WATER=-1.2;// niveau de la mer sur la Terre
{const l=document.getElementById('loading');if(l&&IS_MOON){l.textContent='Atterrissage sur la Lune…';l.style.background='linear-gradient(#0d0e1c,#4a4b58)'}
 if(l&&IS_EARTH){l.textContent='Retour sur la Terre…';l.style.background='linear-gradient(#3d8fe0,#bfe6ff)'}
 if(l&&SAT){l.textContent='Arrivée sur les anneaux de Saturne…';l.style.background='linear-gradient(#02030a,#2a3560)'}
 if(l&&ICI){l.textContent=ICI.charge[0];l.style.background=ICI.charge[1]}}

/* ---------- Rendu ---------- */
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
const isTouch=matchMedia('(pointer:coarse)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,isTouch?1.5:2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const SKY_H=new THREE.Color(ICI?ICI.ciel[0]:WV('#f2c9a0','#0d0e1c','#cdeeff','#18203f')),SKY_T=new THREE.Color(ICI?ICI.ciel[1]:WV('#c98a5a','#000004','#3d8fe0','#02030a'));
scene.fog=ICI?new THREE.Fog(ICI.brume[0],ICI.brume[1],ICI.brume[2]):IS_SAT?new THREE.Fog(0x0b1022,280,1300):IS_MOON?new THREE.Fog(0x07070f,260,1300):new THREE.Fog(SKY_H,IS_EARTH?170:140,IS_EARTH?760:620);
const camera=new THREE.PerspectiveCamera(60,1,.1,2000);
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w/h<1.3?70:60;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

const hemi=ICI?new THREE.HemisphereLight(ICI.hemi[0],ICI.hemi[1],ICI.hemi[2]):IS_SAT?new THREE.HemisphereLight(0xd6ecff,0x52648c,.85):IS_MOON?new THREE.HemisphereLight(0xa8b2c8,0x2c2c30,.55):IS_EARTH?new THREE.HemisphereLight(0xe4f4ff,0x4f7a36,1.6):new THREE.HemisphereLight(0xffe6c8,0x8a3b1e,1.7);scene.add(hemi);
const sun=new THREE.DirectionalLight(ICI?ICI.soleil[0]:IS_MOON||IS_SAT?0xffffff:0xfff0dc,ICI?ICI.soleil[1]:IS_MOON?2.7:IS_SAT?2.3:2.4);sun.position.set(60,90,40);sun.castShadow=true;
sun.shadow.mapSize.set(isTouch?1024:2048,isTouch?1024:2048);
Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:260});sun.shadow.bias=-.0006;
scene.add(sun);scene.add(sun.target);

// Ciel en dégradé
{const g=new THREE.SphereGeometry(1200,32,16);const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:SKY_T},h:{value:SKY_H}},
 vertexShader:'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 t;uniform vec3 h;varying vec3 vp;void main(){float k=smoothstep(-.05,.55,vp.y);gl_FragColor=vec4(mix(h,t,k),1.);}'});
 const sky=new THREE.Mesh(g,m);sky.renderOrder=-1;scene.add(sky);window.__sky=sky;}
/* Le ciel d'un lieu sur gabarit : des étoiles (sauf sous une atmosphère épaisse) et ses astres. Un astre de la fiche :
   {r, pos:[x,y,z], c}                    une boule unie (c : une couleur) ou à bandes (c : une liste de couleurs, du haut vers le bas)
   {plat:true, r, pos, c, halo:couleur}   un disque lumineux tourné vers nous (le Soleil vu de près), avec sa lueur
   {..., anneau:[r1,r2,couleur]}          un anneau autour de la boule ; penche : son inclinaison (0.3 si rien n'est dit)
   Les positions se comptent depuis le chevalier : y vers le haut, à 700-1000 de distance pour rester devant le fond du ciel. */
function lieuCiel(G,L){
 if(L.etoiles){const n=1600,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*Math.PI*2,y=Math.abs(u)*.98+.02,q=Math.sqrt(1-y*y);pos.set([Math.cos(a)*q*1100,y*1100-60,Math.sin(a)*q*1100],i*3)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  G.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false})))}
 for(const a of L.astres){
  if(a.plat){const d=new THREE.Mesh(new THREE.CircleGeometry(a.r,64),new THREE.MeshBasicMaterial({color:a.c,fog:false}));d.position.set(...a.pos);d.lookAt(0,0,0);G.add(d);
   if(a.halo)for(const[k,o]of[[1.18,.42],[1.5,.2],[2,.1]]){const h=new THREE.Mesh(new THREE.CircleGeometry(a.r*k,64),new THREE.MeshBasicMaterial({color:a.halo,transparent:true,opacity:o,fog:false,depthWrite:false,blending:THREE.AdditiveBlending}));
    h.position.set(...a.pos).multiplyScalar(1.01);h.lookAt(0,0,0);G.add(h)}
   continue}
  let mat;
  if(Array.isArray(a.c)){const cv=document.createElement('canvas');cv.width=8;cv.height=256;const x=cv.getContext('2d');const pas=256/(a.c.length*4);for(let i=0;i<a.c.length*4;i++){x.fillStyle=a.c[(i*7)%a.c.length];x.fillRect(0,i*pas,8,pas+1)}
   mat=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv),fog:false})}
  else mat=new THREE.MeshLambertMaterial({color:a.c,fog:false});
  const b=new THREE.Mesh(new THREE.SphereGeometry(a.r,40,24),mat);b.position.set(...a.pos);b.rotation.z=a.penche==null?.3:a.penche;G.add(b);
  if(a.halo){const h=new THREE.Mesh(new THREE.SphereGeometry(a.r*1.07,32,20),new THREE.MeshBasicMaterial({color:a.halo,transparent:true,opacity:.18,fog:false,blending:THREE.AdditiveBlending,depthWrite:false}));h.position.copy(b.position);G.add(h)}
  if(a.anneau){const[r1,r2,col]=a.anneau,rg=new THREE.RingGeometry(r1,r2,96,1);const ring=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.7,side:THREE.DoubleSide,fog:false,depthWrite:false}));
   ring.position.copy(b.position);ring.rotation.set(-Math.PI/2+.95,0,b.rotation.z);G.add(ring)}
 }
}
// Soleil (petit, pâle), Phobos et Deimos
const skyGroup=new THREE.Group();scene.add(skyGroup);
{const s=new THREE.Mesh(new THREE.CircleGeometry(ICI?ICI.disque[0]||1:WV(18,22,26,8),32),new THREE.MeshBasicMaterial({color:ICI?ICI.disque[1]:WV(0xfff8ea,0xffffff,0xfff3b0),fog:false}));s.position.set(480,700,320);s.lookAt(0,0,0);s.visible=!ICI||ICI.disque[0]>0;skyGroup.add(s);
 if(IS_EARTH){// nuages blancs et la Lune pâle, de jour
  const cm=new THREE.MeshLambertMaterial({color:0xffffff,fog:false,flatShading:true});
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2+rnd()*.3,R=650+rnd()*250;const cl=new THREE.Group();cl.position.set(Math.cos(a)*R,260+rnd()*180,Math.sin(a)*R);
   for(let k=0;k<5;k++){const b=new THREE.Mesh(new THREE.DodecahedronGeometry(30+rnd()*25,1),cm);b.position.set((k-2)*38+rnd()*10,rnd()*14,rnd()*20);b.scale.y=.6;cl.add(b)}cl.lookAt(0,cl.position.y,0);skyGroup.add(cl)}
  const mo=new THREE.Mesh(new THREE.CircleGeometry(16,32),new THREE.MeshBasicMaterial({color:0xf2f6ff,transparent:true,opacity:.75,fog:false}));mo.position.set(-420,520,-640);mo.lookAt(0,0,0);skyGroup.add(mo)}
 else if(IS_MARS){const mk=(r,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r,1),new THREE.MeshLambertMaterial({color:c,fog:false,flatShading:true}));m.scale.set(1.3,.9,1);m.position.set(x,y,z);skyGroup.add(m);return m};
  mk(26,-380,420,-600,0x9c8b7e);mk(13,250,520,-700,0xb3a598);}
 else if(ICI)lieuCiel(skyGroup,ICI);
 else if(SAT){
  // Saturne, immense dans le ciel noir, avec ses anneaux ; autour de nous, le reste des anneaux : des milliards de morceaux de glace
  const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');
  const bands=['#e9d6a6','#d9bf86','#efdfb6','#cfb07a','#e4cc96','#f1e3bf','#d6b984','#e8d2a0','#c9a873','#eedcb0'];
  for(let i=0;i<32;i++){x.fillStyle=bands[(i*7)%bands.length];x.fillRect(0,i*8,256,8)}
  const sat=new THREE.Mesh(new THREE.SphereGeometry(150,40,24),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),fog:false}));sat.position.set(-360,330,-760);sat.rotation.z=.32;skyGroup.add(sat);
  const rc=document.createElement('canvas');rc.width=512;rc.height=8;const rx=rc.getContext('2d');
  for(let i=0;i<512;i++){const u=i/512;let a=.55+.35*Math.sin(u*90)*Math.sin(u*23);if(u>.58&&u<.64)a=.05;if(u<.08)a*=.3;rx.fillStyle=`rgba(${230-u*40|0},${214-u*50|0},${180-u*60|0},${clamp(a,0,1)})`;rx.fillRect(i,0,1,8)}
  const rt=new THREE.CanvasTexture(rc);const rg=new THREE.RingGeometry(190,360,96,1);
  {const p=rg.attributes.position,uv=rg.attributes.uv;for(let k=0;k<p.count;k++){const r=Math.hypot(p.getX(k),p.getY(k));uv.setXY(k,(r-190)/170,.5)}}
  const ring=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({map:rt,transparent:true,side:THREE.DoubleSide,fog:false,depthWrite:false}));ring.position.copy(sat.position);ring.rotation.set(-Math.PI/2+.95,0,.32);skyGroup.add(ring);
  window.__saturn=sat;
  const n=1600,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*Math.PI*2,y=Math.abs(u)*.98+.02,q=Math.sqrt(1-y*y);pos.set([Math.cos(a)*q*1100,y*1100-60,Math.sin(a)*q*1100],i*3)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  skyGroup.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false})));
  // la bande scintillante des anneaux, jusqu’à l’horizon
  const m2=2600,p2=new Float32Array(m2*3);for(let i=0;i<m2;i++){const a=Math.random()*Math.PI*2,R=420+Math.random()*700;p2.set([Math.cos(a)*R,-10+Math.random()*60*(R/1100),Math.sin(a)*R],i*3)}
  const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.BufferAttribute(p2,3));
  skyGroup.add(new THREE.Points(g2,new THREE.PointsMaterial({color:0xdff2ff,size:3,sizeAttenuation:false,fog:false,transparent:true,opacity:.8})));
 }
 else{
  // la Terre dans le ciel noir, avec des continents et des nuages inventés (pas une vraie carte)
  const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#2f6fd6';x.fillRect(0,0,512,256);
  let sd=7;const r=()=>(sd=(sd*9301+49297)%233280)/233280;
  x.fillStyle='#4caa5a';for(let i=0;i<9;i++){const cx=r()*512,cy=40+r()*176;for(let k=0;k<14;k++){x.beginPath();x.ellipse(cx+(r()-.5)*90,cy+(r()-.5)*50,10+r()*28,8+r()*18,r()*3,0,7);x.fill()}}
  x.fillStyle='#f4f6fb';x.fillRect(0,0,512,14);x.fillRect(0,242,512,14);
  x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<60;i++){x.beginPath();x.ellipse(r()*512,r()*256,14+r()*40,3+r()*7,r()*.6,0,7);x.fill()}
  const earth=new THREE.Mesh(new THREE.SphereGeometry(60,32,20),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),fog:false}));earth.position.set(-420,230,-760);earth.rotation.z=.4;skyGroup.add(earth);
  const halo=new THREE.Mesh(new THREE.SphereGeometry(64,32,20),new THREE.MeshBasicMaterial({color:0x6fb6ff,transparent:true,opacity:.18,fog:false,blending:THREE.AdditiveBlending,depthWrite:false}));halo.position.copy(earth.position);skyGroup.add(halo);
  window.__earth=earth;
  const n=1600,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*Math.PI*2,y=Math.abs(u)*.98+.02,q=Math.sqrt(1-y*y);pos.set([Math.cos(a)*q*1100,y*1100-60,Math.sin(a)*q*1100],i*3)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  skyGroup.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false})));
 }}

/* ---------- Terrain ---------- */
const S=560,N=210,CELL=S/N;
const HG=new Float32Array((N+1)*(N+1));
const CRATERS=ICI?ICI.crateres:IS_EARTH||IS_SAT?[]:IS_MOON?[[62,-74,26],[-130,-20,30],[130,20,26],[-20,140,22],[20,-150,18],[-150,120,16],[150,-120,20],[100,140,14],[-100,-140,18],[0,90,9],[-40,-110,10],[95,-5,8],[-30,40,7],[40,30,6],[-70,95,8]]
 :[[120,40,22],[-60,110,16],[-140,-120,28],[150,-150,18],[40,-140,14],[-170,60,20],[90,170,15]];
// Points importants (sur la Lune : radio = antenne des messages, plat = cratère aux rochers flottants, boss = base du Capitaine Grisaille)
// Terre : prairie du vaisseau, forêt du camp, plage et mer à l’est (x positif), jardin des abeilles, nid des tortues
// Saturne : un énorme bloc de glace des anneaux ; la luge géante descend la colline de glace, au nord-est
const SAT_SLIDE=[[72,-118],[86,-96],[80,-70],[98,-48],[96,-22],[116,0],[118,24]];
const SAT_HILL=[72,-118,30];
// (lieu sur gabarit : le vaisseau au milieu, ni luge ni camp ; le Capitaine Grisaille, s'il passe, se pose près du vaisseau)
const P=ICI?{ship:[0,0],speeder:[300,300],camp:[300,-300],door:[-300,-300],start:[300,300],boss:[36,40]}
 :IS_SAT?{ship:[0,0],speeder:[14,-12],camp:[300,-300],door:[-300,-300],start:[300,300],boss:[36,40]}
 :IS_EARTH?{ship:[0,0],speeder:[300,300],camp:[-82,-64],door:[-300,-300],start:[300,300],boss:[-18,24],beach:[128,6],garden:[-58,74],nest:[132,-52],hill:[40,110]}
 :IS_MOON?{ship:[0,0],speeder:[300,300],camp:[74,58],door:[-300,-300],start:[300,300],boss:[-62,-56],radio:[-78,30],plat:[62,-74]}
 :{ship:[0,0],speeder:[11,14],camp:[78,-62],door:[-92,-38],start:[22,38],boss:[-18,22],base:[-36,-8]};
const HAS_RACE=IS_MARS;
const RACE_PTS=HAS_RACE?[[22,44],[26,80],[46,112],[78,130],[104,158],[100,196],[70,218],[38,232],[10,250]]:[[300,300],[310,310]];
const FLAT=ICI?[[0,0,24],[36,40,14],...ICI.plats]:IS_SAT?[[0,0,24],[36,40,14],[-30,120,14],[40,90,34],[0,-88,18],[-40,-50,10],[-118,70,14],[-84,-34,9],[-112,-36,10],[-104,2,12],[-127,2,8],[-62,108,10],[-100,104,9],[-80,141,10],[-101,124,13],[-124,124,9],[-56,100,5],[134,82,13],[154,98,9]]:IS_EARTH?[[0,0,24],[-82,-64,24],[-58,74,18],[-18,24,14],[40,110,12]]:IS_MOON?[[0,0,24],[74,58,26],[-78,30,14],[-62,-56,22]]:[[0,0,24],[78,-62,26],[-92,-38,20],[22,38,10],[11,14,6],[10,250,10],[-42,-8,20],[-17,-140,19]];// la dernière : l’arène de Bourrasque
const NO_ROCKS=ICI?ICI.sansRoche:IS_MOON?[[62,-74,30]]:IS_SAT?[[-60,-72,26],[-24,90,20],[0,-88,20],[24,64,16],[72,-118,12],...SAT_SLIDE.map(([x,z])=>[x,z,12]),[84,-80,12],[106,-10,12],[-118,70,18],[-14,12,6],[134,82,24],[154,98,12],[92,48,12],[100,92,12],[136,40,12]]:[];
function smoothE(t){return t*t*(3-2*t)}
function baseH(x,z){
 let h=WV(1,.55,.6)*(3.2*Math.sin(x*.021)*Math.cos(z*.017)+1.8*Math.sin(x*.052+1.3)*Math.sin(z*.046+.7))+.7*Math.sin(x*.13+z*.11)+.35*Math.sin(x*.31-z*.27);
 for(const[cx,cz,r]of CRATERS){const d=Math.hypot(x-cx,z-cz)/r;if(d<1.6){h+=d<1?-(1-d*d)*r*(IS_MOON?.24:.28):0;h+=Math.exp(-((d-1)*(d-1))/(IS_MOON?.025:.04))*r*(IS_MOON?.16:.12)}}
 const R=Math.hypot(x,z);
 if(ICI){h=h*.75*ICI.relief+Math.pow(clamp((R-170)/90,0,1),1.6)*ICI.bord;return h}// un lieu sur gabarit : des bosses douces et un rebord
 if(IS_SAT){// la colline de glace de la luge géante, et une rigole tout le long de la piste
  h=h*.75+SAT_HILL[2]*Math.exp(-((x-SAT_HILL[0])**2+(z-SAT_HILL[1])**2)/(58*58));
  let dm=1e9;for(let k=0;k<SAT_SLIDE.length-1;k++){const[ax,az]=SAT_SLIDE[k],[bx,bz]=SAT_SLIDE[k+1];const vx=bx-ax,vz=bz-az,L2=vx*vx+vz*vz;const t=clamp(((x-ax)*vx+(z-az)*vz)/L2,0,1);dm=Math.min(dm,Math.hypot(x-ax-vx*t,z-az-vz*t))}
  if(dm<7)h-=1.3*(1-dm/7)*(1-dm/7);
  h+=Math.pow(clamp((R-170)/90,0,1),1.6)*34;return h}
 if(IS_EARTH){// collines vertes, puis la plage qui descend dans la mer, à l’est
  const sea=smoothE(clamp((x+9*Math.sin(z*.035)-112)/46,0,1));h=h*(1-sea*.8)+3.2-sea*9;
  h+=Math.pow(clamp((R-170)/90,0,1),1.6)*42*(1-sea);return h}
 h+=Math.pow(clamp((R-170)/90,0,1),1.6)*(IS_MOON?24:55);
 return h;
}
// Chemin de course lissé
const raceCurve=new THREE.CatmullRomCurve3(RACE_PTS.map(([x,z])=>new THREE.Vector3(x,0,z)));
const RACE_SAMPLES=raceCurve.getSpacedPoints(160);
for(const p of RACE_SAMPLES)p.y=baseH(p.x,p.z);
for(let k=0;k<6;k++)for(let i=1;i<RACE_SAMPLES.length-1;i++)RACE_SAMPLES[i].y=(RACE_SAMPLES[i-1].y+RACE_SAMPLES[i].y*2+RACE_SAMPLES[i+1].y)/4;
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
 const x=-S/2+i*CELL,z=-S/2+j*CELL;let h=baseH(x,z);
 for(const[fx,fz,r]of FLAT){const d=Math.hypot(x-fx,z-fz);if(d<r*1.6){const t=smooth((d-r)/(r*.6));h=lerp(baseH(fx,fz)*.4,h,t)}}
 // couloir de course
 let best=1e9,by=0;for(let k=0;k<RACE_SAMPLES.length;k+=2){const p=RACE_SAMPLES[k];const d=(x-p.x)**2+(z-p.z)**2;if(d<best){best=d;by=p.y}}
 best=Math.sqrt(best);if(HAS_RACE&&best<22){h=lerp(by,h,smooth((best-9)/13))}
 HG[j*(N+1)+i]=h;
}
/* ---------- Titan (jour 17) : un lieu à part, très loin du terrain des anneaux (x > 600). On y va avec la Comète. ----------
   Coordonnées locales (u, v) autour de TITAN. Des dunes douces, deux lacs de méthane, un bord qui monte et se perd dans la brume. */
const TITAN=[1000,1000],TI_R=62,TI_LAKES=[[30,6,17],[-44,28,10]],TI_FLAT=[[0,-42,13],[0,-16,13],[-34,-14,17],[-24,16,13],[2,34,15],[0,52,10]];
const onTitan=()=>SAT&&me.p.x>600&&me.p.z>0;
function titanH(u,v){
 let k=1;for(const[a,b,r]of TI_FLAT){const d=Math.hypot(u-a,v-b);k=Math.min(k,smoothE(clamp((d-r*.75)/(r*.5),0,1)))}
 let h=(.7*Math.sin(u*.13+v*.03)+.45*Math.sin(u*.21+v*.17)+.35)*k;
 for(const[a,b,r]of TI_LAKES){const d=Math.hypot(u-a,v-b);if(d<r+5){const e=smoothE(clamp((d-r)/5,0,1));h=d<r?-.15-1.5*(1-(d/r)*(d/r)):lerp(-.15,h,e)}}
 const R=Math.hypot(u,v);if(R>TI_R-4)h+=Math.min(9,Math.pow((R-TI_R+4)/14,2)*4);
 return h;
}
/* ---------- Encelade (jour 19) : un autre lieu à part (x > 600, z négatif). Une plaine de glace blanche coupée par trois grandes
   fissures, les « rayures de tigre », d'où sortent les geysers. Coordonnées locales (u, v) autour de ENCE. ---------- */
const ENCE=[1000,-1000],EN_R=62,EN_CR=[-31,-13,5],EN_CW=4.2,EN_G=.7,EN_FLAT=[[0,-48,13],[-28,26,20],[30,26,14],[0,34,15],[0,54,10]];// EN_G : on saute encore plus haut que sur les anneaux
const onEnc=()=>SAT&&me.p.x>600&&me.p.z<0;
const enC=(i,u)=>EN_CR[i]+1.5*Math.sin(u*.07+i*2);// le milieu de la fissure i
function encH(u,v){
 let k=1;for(const[a,b,r]of EN_FLAT){const d=Math.hypot(u-a,v-b);k=Math.min(k,smoothE(clamp((d-r*.75)/(r*.5),0,1)))}
 let h=(.45*Math.sin(u*.12+v*.05)+.3*Math.sin(u*.2-v*.16)+.3)*k;
 for(let i=0;i<3;i++){const d=Math.abs(v-enC(i,u));if(d<EN_CW+2)h*=smoothE(clamp((d-EN_CW)/2,0,1));if(d<EN_CW)h=-2.6*smoothE(1-d/EN_CW)}
 const R=Math.hypot(u,v);if(R>EN_R-4)h+=Math.min(9,Math.pow((R-EN_R+4)/14,2)*4);
 return h;
}
function H(x,z){
 if(x>600)return z>0?titanH(x-TITAN[0],z-TITAN[1]):encH(x-ENCE[0],z-ENCE[1]);
 const fx=clamp((x+S/2)/CELL,0,N-.001),fz=clamp((z+S/2)/CELL,0,N-.001);const i=Math.floor(fx),j=Math.floor(fz),u=fx-i,v=fz-j;
 const a=HG[j*(N+1)+i],b=HG[j*(N+1)+i+1],c=HG[(j+1)*(N+1)+i],d=HG[(j+1)*(N+1)+i+1];
 return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v);
}
for(const p of RACE_SAMPLES)p.y=H(p.x,p.z);
{
 const g=new THREE.PlaneGeometry(S,S,N,N);g.rotateX(-Math.PI/2);
 const pos=g.attributes.position;const col=new Float32Array(pos.count*3);const c=new THREE.Color();
 const sol=ICI?ICI.sol:[WV('#c8552b','#8e8f96','#5ea845','#d3e4f4'),WV('#e08a57','#b9bac0','#8cc85a','#f5faff'),WV('#9a3d1e','#5c5e68','#3f7f38','#8ea4c0'),WV('#f0b07c','#c9cad0','#9b9b90','#a9dcff')];
 const c1=new THREE.Color(sol[0]),c2=new THREE.Color(sol[1]),c3=new THREE.Color(sol[2]),c4=new THREE.Color(sol[3]);
 const sand=new THREE.Color('#ecdca6'),wet=new THREE.Color('#c9b27a');
 for(let k=0;k<pos.count;k++){
  const x=pos.getX(k),z=pos.getZ(k);const i=Math.round((x+S/2)/CELL),j=Math.round((z+S/2)/CELL);const h=HG[j*(N+1)+i];pos.setY(k,h);
  const n=.5+.5*Math.sin(x*.09+Math.sin(z*.07)*2)*Math.cos(z*.08);
  c.copy(c1).lerp(c2,n*.8);
  if(IS_EARTH){const fo=.5+.5*Math.sin(x*.017-.6)*Math.cos(z*.019+1.1);if(fo>.6)c.lerp(c3,clamp((fo-.6)*2.2,0,.7));if(h>14)c.lerp(c4,clamp((h-14)/24,0,.8));
   if(h<WATER+2.4)c.copy(h<WATER+.3?wet:sand)}
  else if(IS_SAT){const st=.5+.5*Math.sin(x*.023+z*.011+Math.sin(z*.05)*1.5);if(st>.7)c.lerp(c4,clamp((st-.7)*2.6,0,.65));
   const rk=.5+.5*Math.sin(x*.013-1.1)*Math.cos(z*.017+.5);if(rk>.78)c.lerp(c3,clamp((rk-.78)*2.5,0,.45));if(h>16)c.lerp(c3,clamp((h-16)/30,0,.5))}
  else if(IS_MOON){const mare=.5+.5*Math.sin(x*.011+1.7)*Math.cos(z*.013-.4);if(mare>.62)c.lerp(c3,clamp((mare-.62)*2.4,0,.75));if(h>14)c.lerp(c4,clamp((h-14)/30,0,.6))}
  else{if(h>12)c.lerp(c3,clamp((h-12)/30,0,.7));if(h<-1.5)c.lerp(c3,.35);
   let near=1e9;for(let q=0;q<RACE_SAMPLES.length;q+=4){const p=RACE_SAMPLES[q];near=Math.min(near,(x-p.x)**2+(z-p.z)**2)}if(near<36)c.lerp(c4,.35)}
  col[k*3]=c.r;col[k*3+1]=c.g;col[k*3+2]=c.b;
 }
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
 const t=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));t.receiveShadow=true;scene.add(t);
}
// Olympus Mons au loin
if(IS_MARS){const g=new THREE.ConeGeometry(220,70,40,4,true);const p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);if(y>30)p.setY(k,30+(y-30)*.15)}g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0xb2603a,flatShading:true}));m.position.set(-360,30,-460);scene.add(m);}

/* ---------- Collisions ---------- */
const COL=[];// {x,z,r,id}
function addCol(x,z,r,id){const c={x,z,r,id};COL.push(c);return c}
function pushOut(p,rad){
 for(const c of COL){if(c.off||(c.top!=null&&p.y!=null&&p.y>c.top-.3))continue;const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),m=c.r+rad;if(d<m&&d>1e-4){p.x=c.x+dx/d*m;p.z=c.z+dz/d*m;p.hit=true}}
 if(p.x>600){const C=p.z>0?TITAN:ENCE,R=p.z>0?TI_R:EN_R,u=p.x-C[0],v=p.z-C[1],q=Math.hypot(u,v);if(q>R){p.x=C[0]+u/q*R;p.z=C[1]+v/q*R}return}
 const R=Math.hypot(p.x,p.z);if(R>258){p.x*=258/R;p.z*=258/R}// assez large pour toute la piste du canyon (jusqu’à 250 m)
}

/* ---------- Matériaux et aides ---------- */
const MAT={};
function lam(c,o={}){const k=c+JSON.stringify(o);return MAT[k]||(MAT[k]=new THREE.MeshLambertMaterial({color:c,...o}))}
function glowM(c,op=1){return new THREE.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,depthWrite:op>=1,blending:op<1?THREE.AdditiveBlending:THREE.NormalBlending})}
function mesh(g,m,x=0,y=0,z=0,par){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;if(par)par.add(o);return o}

/* ---------- Rochers ---------- */
{
 const g=new THREE.DodecahedronGeometry(1,0);const ROCK_N=ICI?ICI.roches[0]:IS_EARTH?110:IS_SAT?260:340;const im=new THREE.InstancedMesh(g,lam(ICI?ICI.roches[1]:WV(0x8e3a1c,0x75767e,0x8f8f86,0xd8eeff),{flatShading:true}),ROCK_N);im.castShadow=true;im.receiveShadow=true;
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3(),v=new THREE.Vector3();let n=0;
 const avoid=(x,z)=>{for(const[fx,fz,r]of FLAT.concat(NO_ROCKS))if(Math.hypot(x-fx,z-fz)<r+4)return true;for(let k=0;k<RACE_SAMPLES.length;k+=3){const p=RACE_SAMPLES[k];if(Math.hypot(x-p.x,z-p.z)<11)return true}return false};
 while(n<ROCK_N){const x=(rnd()-.5)*400,z=(rnd()-.5)*400;if(Math.hypot(x,z)>200||avoid(x,z)||IS_EARTH&&H(x,z)<WATER+2.6)continue;
  const sc=rnd()<.12?2+rnd()*2.6:.3+rnd()*1.1;e.set(rnd()*3,rnd()*3,rnd()*3);q.setFromEuler(e);s.set(sc*(1+rnd()*.5),sc*(.6+rnd()*.5),sc);v.set(x,H(x,z)+sc*.25,z);
  m.compose(v,q,s);im.setMatrixAt(n++,m);if(sc>1.6)addCol(x,z,sc*1.05)}
 scene.add(im);
}
// Saturne : des blocs de glace qui flottent lentement au-dessus des anneaux (simple décor) ; un lieu sur gabarit peut avoir les siens (fiche : blocs)
const SAT_CHUNKS=new THREE.Group();
{const blocs=ICI?ICI.blocs:SAT?[46,0xe3f3ff]:null;
if(blocs){scene.add(SAT_CHUNKS);const m=lam(blocs[1],{flatShading:true});
 for(let i=0;i<blocs[0];i++){const a=rnd()*Math.PI*2,R=60+rnd()*200,s=.6+rnd()*(rnd()<.2?6:2.4);const c=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),m);c.position.set(Math.cos(a)*R,26+rnd()*70,Math.sin(a)*R);c.rotation.set(rnd()*3,rnd()*3,rnd()*3);SAT_CHUNKS.add(c)}}}
// Mesas le long du canyon (on peut se tenir dessus : MESAS sert de plateformes)
const MESAS=[];
if(HAS_RACE)for(let k=6;k<RACE_SAMPLES.length-4;k+=7){const p=RACE_SAMPLES[k],q2=RACE_SAMPLES[k+2];const dx=q2.x-p.x,dz=q2.z-p.z,L=Math.hypot(dx,dz)||1;
 for(const side of[-1,1]){const off=15+rnd()*6;const x=p.x-dz/L*off*side,z=p.z+dx/L*off*side;const h=8+rnd()*14,r=3.5+rnd()*3;
  // jamais dans la piste, même dans les virages : on garde 12 m libres autour de toute la course
  let near=1e9;for(const q of RACE_SAMPLES)near=Math.min(near,Math.hypot(q.x-x,q.z-z));if(near<r*1.15+12)continue;
  const m=mesh(new THREE.CylinderGeometry(r*.8,r*1.15,h,7),lam(rnd()<.5?0xa8471f:0xb9562a,{flatShading:true}),x,H(x,z)+h/2-1,z,scene);m.rotation.y=rnd()*3;const mc=addCol(x,z,r*1.05);const mt=H(x,z)+h-1;mc.top=mt;MESAS.push({x,z,r:r*.8,top:mt,h})}}

/* ---------- Vaisseau « La Comète » ---------- */
const shipG=new THREE.Group();scene.add(shipG);shipG.position.set(P.ship[0],H(...P.ship),P.ship[1]);
{
 const white=lam(0xf4efe6),orange=lam(0xf08a3c),blue=lam(0x3b2f7a),glass=new THREE.MeshLambertMaterial({color:0x7fe3ff,emissive:0x1a6f8a});
 mesh(new THREE.CylinderGeometry(3.2,4.2,9,20),white,0,7.5,0,shipG);
 mesh(new THREE.CylinderGeometry(3.25,3.25,1.2,20),orange,0,9.2,0,shipG);
 mesh(new THREE.ConeGeometry(3.2,5,20),orange,0,14.5,0,shipG);
 mesh(new THREE.SphereGeometry(.5,12,8),lam(0xffc23d),0,17.1,0,shipG);
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3;const leg=mesh(new THREE.BoxGeometry(.7,5,2.2),blue,Math.sin(a)*4.4,2.6,Math.cos(a)*4.4,shipG);leg.rotation.y=a;leg.rotation.x=0;
  const fin=mesh(new THREE.BoxGeometry(.5,4,3),orange,Math.sin(a)*4.6,5,Math.cos(a)*4.6,shipG);fin.rotation.y=a;
  mesh(new THREE.CylinderGeometry(.9,1.1,.5,10),blue,Math.sin(a)*5.2,.25,Math.cos(a)*5.2,shipG)}
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;const w=mesh(new THREE.CircleGeometry(.75,16),glass,Math.sin(a)*3.42,10.8,Math.cos(a)*3.42,shipG);w.lookAt(Math.sin(a)*10,10.8,Math.cos(a)*10)}
 const ramp=mesh(new THREE.BoxGeometry(2.4,.25,5),blue,0,1.6,5.4,shipG);ramp.rotation.x=.42;
 mesh(new THREE.CylinderGeometry(2.6,3,1.6,20),lam(0x5b4a8f),0,3.4,0,shipG);
 const glow=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.2,20),glowM(0x7fe3ff,.6));glow.position.y=2.5;shipG.add(glow);
 addCol(P.ship[0],P.ship[1],5.6,'ship');
}
// Plateforme d'atterrissage
{const pad=mesh(new THREE.CylinderGeometry(16,16,.4,40),lam(0x6c5a8e),P.ship[0],H(...P.ship)-.05,P.ship[1],scene);pad.castShadow=false;
 for(let i=0;i<12;i++){const a=i*Math.PI/6;const l=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.5),glowM(0x7fe3ff));l.position.set(Math.sin(a)*15,H(0,0)+.2,Math.cos(a)*15);scene.add(l)}}

/* ---------- Héros (personnage original) ---------- */
const SABER_COLORS=[{n:'Cyan',c:0x38d9f5},{n:'Vert',c:0x52f06b},{n:'Violet',c:0xc77dff},{n:'Or',c:0xffc23d}];
function makeHero(){
 const g=new THREE.Group();const suit=lam(0xf5efe3),vest=lam(0x2fa3a0),dark=lam(0x3b2f7a),skin=lam(0xf2c29b),scarf=lam(0xff6f61),hair=lam(0x5a3a22),orange=lam(0xf08a3c);
 const hips=new THREE.Group();hips.position.y=.95;g.add(hips);
 const legL=new THREE.Group(),legR=new THREE.Group();legL.position.set(-.18,0,0);legR.position.set(.18,0,0);hips.add(legL,legR);
 for(const L of[legL,legR]){mesh(new THREE.CapsuleGeometry(.13,.5,4,8),suit,0,-.38,0,L);mesh(new THREE.BoxGeometry(.24,.18,.36),dark,0,-.82,.05,L)}
 const torso=new THREE.Group();hips.add(torso);
 mesh(new THREE.CapsuleGeometry(.3,.38,4,10),vest,0,.38,0,torso);
 mesh(new THREE.TorusGeometry(.31,.05,6,16),orange,0,.12,0,torso).rotation.x=Math.PI/2;
 const pack=mesh(new THREE.BoxGeometry(.42,.48,.2),dark,0,.42,-.3,torso);
 mesh(new THREE.CylinderGeometry(.02,.02,.4),dark,.12,.86,-.32,torso);mesh(new THREE.SphereGeometry(.05,8,6),glowM(0x38d9f5),.12,1.07,-.32,torso);
 // écharpe
 mesh(new THREE.TorusGeometry(.2,.07,6,12),scarf,0,.74,0,torso).rotation.x=Math.PI/2;
 const tail=new THREE.Group();tail.position.set(.1,.74,-.18);torso.add(tail);mesh(new THREE.BoxGeometry(.14,.04,.5),scarf,0,0,-.25,tail);
 const head=new THREE.Group();head.position.y=1.05;torso.add(head);
 mesh(new THREE.SphereGeometry(.3,16,12),skin,0,0,0,head);
 const hr=mesh(new THREE.SphereGeometry(.315,16,12,0,Math.PI*2,0,Math.PI*.5),hair,0,.02,-.02,head);hr.rotation.x=-.25;
 for(const s of[-1,1]){mesh(new THREE.SphereGeometry(.045,8,6),dark,.11*s,.02,.27,head)}
 // lunettes de pilote sur le front
 mesh(new THREE.TorusGeometry(.3,.04,6,20),orange,0,.14,0,head).rotation.x=Math.PI/2-.2;
 for(const s of[-1,1]){const gg=mesh(new THREE.CylinderGeometry(.08,.08,.06,12),new THREE.MeshLambertMaterial({color:0x7fe3ff,emissive:0x0d5a6a}),.12*s,.2,.26,head);gg.rotation.x=Math.PI/2-.4}
 const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(-.38,.62,0);armR.position.set(.38,.62,0);torso.add(armL,armR);
 for(const A of[armL,armR]){mesh(new THREE.CapsuleGeometry(.09,.42,4,8),suit,0,-.28,0,A);mesh(new THREE.SphereGeometry(.1,8,6),dark,0,-.56,0,A)}
 // épée de lumière
 const saber=new THREE.Group();saber.position.set(0,-.58,.05);armR.add(saber);
 mesh(new THREE.CylinderGeometry(.045,.05,.3,10),lam(0xbfc6d6),0,0,0,saber);mesh(new THREE.CylinderGeometry(.06,.06,.06,10),dark,0,.14,0,saber);
 const bladeM=new THREE.MeshBasicMaterial({color:0xffffff});const blade=new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,1.1,10),bladeM);blade.position.y=.72;saber.add(blade);
 const glowMat=glowM(SABER_COLORS[0].c,.55);const gl=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,1.2,12),glowMat);gl.position.y=.72;saber.add(gl);
 const blade2=blade.clone(),gl2=gl.clone();blade2.position.y=-.72;gl2.position.y=-.72;blade2.visible=gl2.visible=false;saber.add(blade2,gl2);
 saber.rotation.set(.5,0,-.55);
 g.traverse(o=>{if(o.isMesh&&o.material!==glowMat&&o.material!==bladeM)o.castShadow=true});
 return{g,hips,legL,legR,torso,armL,armR,head,tail,saber,glowMat,bladeM,blade,gl,blade2,gl2};
}
/* ---------- Ronchonbot (robot original, rigolo) ---------- */
const ROBO_G={body:new THREE.SphereGeometry(.62,16,12),eye:new THREE.CircleGeometry(.24,20),pupil:new THREE.CircleGeometry(.1,14),brow:new THREE.BoxGeometry(.42,.08,.06),ant:new THREE.CylinderGeometry(.025,.025,.36),ball:new THREE.SphereGeometry(.08,8,6),foot:new THREE.BoxGeometry(.24,.14,.34),band:new THREE.TorusGeometry(.6,.06,6,20)};
function makeRobot(){
 const g=new THREE.Group();const b=new THREE.Group();b.position.y=.86;g.add(b);
 const body=mesh(ROBO_G.body,lam(0xd9d4ea),0,0,0,b);body.scale.set(1,.92,1);
 mesh(ROBO_G.band,lam(0xf08a3c),0,-.12,0,b).rotation.x=Math.PI/2;
 const eyeM=new THREE.MeshBasicMaterial({color:0xfff2b0});const eye=new THREE.Mesh(ROBO_G.eye,eyeM);eye.position.set(0,.12,.6);b.add(eye);
 const pu=new THREE.Mesh(ROBO_G.pupil,new THREE.MeshBasicMaterial({color:0x26214d}));pu.position.set(0,.12,.615);b.add(pu);
 const brow=mesh(ROBO_G.brow,lam(0x3b2f7a),0,.42,.52,b);brow.rotation.z=.25;
 const ant=mesh(ROBO_G.ant,lam(0x3b2f7a),.15,.72,0,b);const ball=mesh(ROBO_G.ball,glowM(0xff6f61),.15,.92,0,b);
 const fL=mesh(ROBO_G.foot,lam(0x3b2f7a),-.24,.07,.04,g),fR=mesh(ROBO_G.foot,lam(0x3b2f7a),.24,.07,.04,g);
 let spring=null;
 if(IS_MOON){// Rebondobot : un gros ressort sous le corps, des pieds-ventouses
  body.material=lam(0xe6f2ff);fL.visible=fR.visible=false;spring=new THREE.Group();g.add(spring);
  for(let i=0;i<4;i++)mesh(ROBO_G.band,lam(0xbfc6d6),0,.08+i*.14,0,spring).scale.set(.42,.42,.42),spring.children[i].rotation.x=Math.PI/2;
  mesh(new THREE.CylinderGeometry(.3,.34,.1,16),lam(0x38d9f5),0,.03,0,g);}
 return{g,b,eyeM,pu,brow,ball,fL,fR,spring};
}
/* ---------- Capitaine Grisaille (boss original) ---------- */
function makeBoss(){
 const g=new THREE.Group();const b=new THREE.Group();b.position.y=2.6;g.add(b);
 const saucer=new THREE.Group();g.add(saucer);
 mesh(new THREE.CylinderGeometry(3,3.4,.7,28),lam(0xb9c0d4),0,.9,0,saucer);mesh(new THREE.CylinderGeometry(3.45,3.45,.18,28),lam(0xf08a3c),0,.9,0,saucer);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;const l=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),glowM(0x7fe3ff));l.position.set(Math.sin(a)*3.2,.65,Math.cos(a)*3.2);saucer.add(l)}
 mesh(new THREE.SphereGeometry(1.5,20,16),lam(0x7b4bb3),0,0,0,b);
 mesh(new THREE.TorusGeometry(1.48,.12,8,24),lam(0xffc23d),0,-.2,0,b).rotation.x=Math.PI/2;
 const eyeM=new THREE.MeshBasicMaterial({color:0xfff2b0});const eye=new THREE.Mesh(new THREE.CircleGeometry(.5,24),eyeM);eye.position.set(.35,.35,1.42);b.add(eye);
 mesh(new THREE.TorusGeometry(.55,.07,6,24),lam(0xffc23d),.35,.35,1.43,b);
 const pu=new THREE.Mesh(new THREE.CircleGeometry(.2,16),new THREE.MeshBasicMaterial({color:0x26214d}));pu.position.set(.35,.35,1.45);b.add(pu);
 mesh(new THREE.SphereGeometry(.18,10,8),lam(0x3b2f7a),-.45,.4,1.36,b);
 for(const s of[-1,1]){const m=mesh(new THREE.TorusGeometry(.45,.09,6,16,Math.PI),lam(0xffc23d),.4*s,-.25,1.3,b);m.rotation.z=s>0?Math.PI:0;m.rotation.y=0}
 // sur la Terre, le Capitaine est en vacances : grand chapeau de paille et bouée canard
 if(IS_EARTH){mesh(new THREE.CylinderGeometry(2.1,2.1,.08,24),lam(0xf2d27a),0,1.32,0,b);
  const ring=new THREE.Group();ring.position.y=-1.25;b.add(ring);mesh(new THREE.TorusGeometry(1.75,.38,10,28),lam(0xffd23d),0,0,0,ring).rotation.x=Math.PI/2;
  mesh(new THREE.SphereGeometry(.5,12,10),lam(0xffd23d),0,.55,1.85,ring);mesh(new THREE.ConeGeometry(.22,.45,8),lam(0xff8a3d),0,.5,2.35,ring).rotation.x=Math.PI/2;
  for(const s of[-1,1])mesh(new THREE.SphereGeometry(.08,6,6),lam(0x26214d),.2*s,.72,2.25,ring)}
 // chapeau haut-de-forme
 mesh(new THREE.CylinderGeometry(.95,.95,.12,20),lam(0x26214d),0,1.35,0,b);mesh(new THREE.CylinderGeometry(.6,.65,1,20),lam(0x26214d),0,1.9,0,b);mesh(new THREE.CylinderGeometry(.66,.66,.18,20),lam(0xff6f61),0,1.5,0,b);
 const shield=new THREE.Mesh(new THREE.SphereGeometry(3.2,24,16),new THREE.MeshBasicMaterial({color:0x7fe3ff,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending}));shield.position.y=2.4;g.add(shield);
 if(IS_MOON){const helm=new THREE.Mesh(new THREE.SphereGeometry(2.3,24,16),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.28,depthWrite:false}));helm.position.y=2.9;g.add(helm);
  mesh(new THREE.TorusGeometry(2.05,.22,8,28),lam(0xf5efe3),0,1.25,0,b).rotation.x=Math.PI/2;
  mesh(new THREE.BoxGeometry(1.4,1.5,.7),lam(0xf5efe3),0,-.2,-1.6,b);}
 const dizzy=new THREE.Group();dizzy.position.y=4.8;g.add(dizzy);
 for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.22),glowM(0xffe14d));const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);dizzy.add(s)}
 return{g,b,saucer,shield,dizzy,eyeM};
}
/* ---------- Bip (droïde compagnon) ---------- */
function makeBip(){
 const g=new THREE.Group();mesh(new THREE.SphereGeometry(.26,16,12),lam(0xffffff),0,0,0,g);
 mesh(new THREE.TorusGeometry(.26,.04,6,20),lam(0x38d9f5),0,0,0,g).rotation.x=Math.PI/2;
 const e=new THREE.Mesh(new THREE.CircleGeometry(.1,14),new THREE.MeshBasicMaterial({color:0x0aa6c9}));e.position.set(0,.04,.255);g.add(e);
 const l=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),glowM(0x38d9f5));l.position.y=.32;g.add(l);
 return g;
}
/* ---------- Glisseur (véhicule original) ---------- */
function makeSpeeder(){
 const g=new THREE.Group();const body=new THREE.Group();g.add(body);
 const m=mesh(new THREE.CapsuleGeometry(.7,2.2,6,12),lam(0xf08a3c),0,.9,0,body);m.rotation.x=Math.PI/2;m.scale.set(1.2,.6,1);
 for(const s of[-1,1]){const p=mesh(new THREE.CapsuleGeometry(.32,1.6,4,10),lam(0xf5efe3),1.15*s,.75,-.2,body);p.rotation.x=Math.PI/2;
  const gl=new THREE.Mesh(new THREE.CircleGeometry(.3,14),glowM(0x7fe3ff));gl.position.set(1.15*s,.75,-1.32);gl.rotation.y=Math.PI;body.add(gl)}
 mesh(new THREE.BoxGeometry(.9,.25,1),lam(0x3b2f7a),0,1.32,-.35,body);
 mesh(new THREE.BoxGeometry(1.1,.08,.12),lam(0x3b2f7a),0,1.6,.9,body);mesh(new THREE.CylinderGeometry(.05,.05,.5),lam(0x3b2f7a),0,1.38,.9,body);
 const w=mesh(new THREE.BoxGeometry(.9,.5,.06),new THREE.MeshLambertMaterial({color:0x7fe3ff,transparent:true,opacity:.6}),0,1.55,1.25,body);w.rotation.x=-.5;
 const under=new THREE.Mesh(new THREE.CircleGeometry(1.4,24),glowM(0x7fe3ff,.45));under.rotation.x=-Math.PI/2;under.position.y=.2;g.add(under);
 return{g,body,under};
}

/* ---------- Effets : étoiles, textes ---------- */
const starTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.translate(32,32);x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const r=i%2?11:30,a=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.shadowColor='#fff';x.shadowBlur=8;x.fill();return new THREE.CanvasTexture(c)})();
const FX=[];
function burst(pos,color=0xffe14d,n=26,spd=6){
 const g=new THREE.BufferGeometry();const p=new Float32Array(n*3),v=[];
 for(let i=0;i<n;i++){p[i*3]=pos.x;p[i*3+1]=pos.y;p[i*3+2]=pos.z;const a=Math.random()*Math.PI*2,u=Math.random()*2-1,s=spd*(.5+Math.random()*.7);v.push([Math.cos(a)*Math.sqrt(1-u*u)*s,Math.abs(u)*s+2,Math.sin(a)*Math.sqrt(1-u*u)*s])}
 g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const m=new THREE.PointsMaterial({map:starTex,color,size:.7,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 const o=new THREE.Points(g,m);scene.add(o);FX.push({o,v,t:0,life:1.1,type:'b'});
}
function floatText(txt,pos,color='#fff'){
 const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.font='700 56px Fredoka,sans-serif';x.textAlign='center';x.lineWidth=10;x.strokeStyle='#3b2f7a';x.strokeText(txt,128,66);x.fillStyle=color;x.fillText(txt,128,66);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));s.scale.set(2.6,1,1);s.position.copy(pos);s.renderOrder=10;scene.add(s);FX.push({o:s,t:0,life:1.2,type:'t'});
}
function wave(pos,color=0xc77dff){
 const m=new THREE.Mesh(new THREE.RingGeometry(.6,1,40),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
 m.rotation.x=-Math.PI/2;m.position.copy(pos);m.position.y+=.5;scene.add(m);FX.push({o:m,t:0,life:.6,type:'w'});
}
function updFX(dt){
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;const k=f.t/f.life;
  if(f.type==='b'){const a=f.o.geometry.attributes.position;for(let j=0;j<f.v.length;j++){f.v[j][1]-=9*dt;a.array[j*3]+=f.v[j][0]*dt;a.array[j*3+1]+=f.v[j][1]*dt;a.array[j*3+2]+=f.v[j][2]*dt}a.needsUpdate=true;f.o.material.opacity=1-k}
  else if(f.type==='t'){f.o.position.y+=dt*1.4;f.o.material.opacity=1-k*k}
  else{const s=1+k*12;f.o.scale.set(s,s,s);f.o.material.opacity=.8*(1-k)}
  if(k>=1){scene.remove(f.o);f.o.geometry?.dispose();f.o.material.map&&f.o.material.map!==starTex&&f.o.material.map.dispose();f.o.material.dispose();FX.splice(i,1)}}
}
