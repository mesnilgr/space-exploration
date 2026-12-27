/* ================= JOUR 6 : RONFLOR, LE GÉANT QUI DORT DANS LE VOLCAN (Mars) =================
   Personnage original. Gag : à chaque ronflement (RRRON… PSCHHH !), les Ronchonbots sautent en l’air.
   Il marche en dormant (somnambule), prend le gros coussin tout neuf de Bip comme un doudou, et retourne dormir
   au sommet de son volcan, à l’ouest (au pied d’Olympus Mons, le géant des volcans).
   Session 1 : 🦘 l’escalade : 3 tremplins bloqués par des pierres ponces (une question chacune) jusqu’au sommet,
               💎 les éclats de cristal : à chaque ronflement, un éclat saute du cratère et s’enfuit ; l’attraper,
               📈 le sismomètre : poser 3 capteurs près de sa tête en avançant seulement pendant qu’il ronfle
                  (quand il ouvre un œil, on ne bouge plus !). Comme la sonde InSight.
   Session 2 : 3 pierres chantantes (les notes de la berceuse), puis le réveil en douceur au sommet :
               1. jouer la berceuse en rythme sur la pierre-carillon  2. sauter par-dessus les ondes de ronflement,
               puis éclater sa bulle de nez  3. éclater les Z avant qu’ils s’envolent (il se rendort sinon).
   Récompense : le coussin-trampoline de la base. Vrai fait : Olympus Mons est le plus haut volcan du système solaire ;
   la sonde InSight a enregistré des séismes sur Mars. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 ronf:()=>{sweep('sawtooth',[52,78,58],[.7,1.3],.22,[180,420,160]);noise(1.2,.16,220);tone(40,1.2,'sine',.25,.7,.1);noise(.9,.1,2600,1.35)},
 yawn:()=>{sweep('triangle',[220,420,180],[.5,1.4],.16,[600,1400,500])},
 hmm:()=>{tone(150,.5,'triangle',.14,1.25);tone(120,.4,'triangle',.1,.9,.35)},
 pfou:()=>{noise(.6,.26,900);sweep('sine',[300,120],[.5],.12,[600,300])},
 bipbip:()=>{tone(1320,.08,'square',.06);tone(1760,.1,'square',.06,1,.12)},
 note:i=>{const f=[392,440,494,523,587,659,698,784][((i%8)+8)%8];tone(f,.6,'triangle',.18,1);tone(f*2,.3,'sine',.05,1,.02)},
 bubble:()=>{tone(500,.25,'sine',.12,2.2)},
 popz:()=>{tone(1100+Math.random()*300,.08,'sine',.2,2.4);noise(.06,.14,5000)},
 quake:()=>{tone(36,1.4,'sine',.3,.7);noise(1.2,.2,120)}
});

/* ---------- Le monstre ---------- */
const RF=addMonster({id:'ronflor',day:6,planet:'mars',n:'Ronflor',e:'😴',where:'Mars · le volcan de Ronflor, près d’Olympus Mons',crysC:0xffb86b,crysE:'💤',
 why:'Il n’était pas méchant : il marche en dormant ! Il a pris le coussin de Bip sans même se réveiller, comme un doudou.',
 fact:'Olympus Mons, sur Mars, est le plus haut volcan du système solaire : environ 22 kilomètres de haut, deux fois et demie la hauteur de l’Everest.',
 factMore:'La sonde InSight, posée sur Mars en 2018, avait un sismomètre très sensible : elle a enregistré plus de 1 300 séismes martiens. Le sol de Mars tremble un peu… comme quand Ronflor ronfle !',
 reward:'le coussin-trampoline de la base (on rebondit très haut)',
 story:'Ronflor, le géant somnambule, a pris le gros coussin tout neuf de Bip ! Il dort au sommet de son volcan, à l’ouest. Grimpe avec les tremplins, attrape les éclats de cristal, pose le sismomètre, puis réveille-le en douceur.',
 fightT:'Réveille Ronflor en douceur au sommet du volcan : 3 phases (la berceuse, les ronflements, les Z)',
 wakeT:'Oh non, il s’est rendormi ! Recommence le même truc.',
 nextT:['Bravo ! Il bâille… mais il dort encore un peu !','Super ! Encore un effort pour le réveiller !'],
 next:{id:'megaronchon',e:'🤖',where:'Mars · le camp des Ronchonbots',txt:'Une tour géante, faite de Ronchonbots empilés les uns sur les autres… elle vacille… ATCHOUM ! C’est Méga-Ronchon…'}});
RF.s.tr=Object.assign({pads:0,top:false,shards:0,sis:0,notes:[false,false,false],shakeSaid:false,eyeSaid:false},RF.s.tr||{});
jeuTest({RF});
//==== LIEU mars ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Le modèle : un géant en pyjama étoilé, avec un bonnet de nuit ---------- */
const RF_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
function makeRonflor(){
 const g=new THREE.Group();const lie=new THREE.Group();g.add(lie);const B=new THREE.Group();lie.add(B);const parts=[];
 const pj=new THREE.MeshLambertMaterial({color:0x6a5acd,flatShading:true}),skin=new THREE.MeshLambertMaterial({color:0x9fd8c8,flatShading:true});
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par||B);parts.push([o,mat]);return o};
 const legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(1*s,1.9,0);B.add(l);add(new THREE.CylinderGeometry(.75,.8,1.9,10),pj,0,-.95,0,l);add(new THREE.SphereGeometry(.85,10,8),skin,0,-1.85,.35,l).scale.set(1,.6,1.4);return l});
 const torso=add(new THREE.SphereGeometry(2.5,16,12),pj,0,3.6,0);torso.scale.set(1,1.08,.95);
 const dotM=new THREE.MeshBasicMaterial({color:0xffe14d});
 for(let i=0;i<9;i++){const a=-1+i*.25,b=Math.sin(i*2.1)*.7;const st=new THREE.Mesh(starGeo,dotM);st.scale.setScalar(.22);st.position.set(Math.sin(a)*2.3,3.6+b*1.6,Math.cos(a)*2.25);st.lookAt(0,3.6+b*1.6,9);torso.parent.add(st);parts.push([st,dotM])}
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(2.35*s,4.7,0);B.add(a);add(new THREE.CylinderGeometry(.55,.6,2.6,10),pj,0,-1.3,0,a);add(new THREE.SphereGeometry(.7,10,8),skin,0,-2.7,0,a);a.rotation.z=.25*s;return a});
 const head=new THREE.Group();head.position.set(0,6.9,0);B.add(head);
 add(new THREE.SphereGeometry(1.65,16,12),skin,0,0,0,head);
 for(const s of[-1,1])add(new THREE.SphereGeometry(.42,8,6),skin,1.6*s,0,0,head);
 const nose=add(new THREE.SphereGeometry(.5,12,8),new THREE.MeshLambertMaterial({color:0xff9aa8}),0,-.05,1.6,head);
 const lids=[-1,1].map(s=>{const l=add(new THREE.TorusGeometry(.32,.07,6,12,Math.PI),lam(0x2a2040),.6*s,.45,1.45,head);l.rotation.z=Math.PI;return l});
 const eyes=[-1,1].map(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),lam(0xffffff));e.position.set(.6*s,.45,1.38);head.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),new THREE.MeshBasicMaterial({color:0x1a1030}));p.position.set(0,0,.3);e.add(p);e.visible=false;parts.push([e,e.material]);return e});
 const mouth=add(new THREE.SphereGeometry(.38,12,8),new THREE.MeshBasicMaterial({color:0x5a1a3a}),0,-.75,1.45,head);mouth.scale.set(1,.35,.5);
 // le bonnet de nuit, avec son pompon
 const cap=new THREE.Group();cap.position.set(0,1.1,-.2);cap.rotation.x=-.5;head.add(cap);
 add(new THREE.ConeGeometry(1.45,3,12),new THREE.MeshLambertMaterial({color:0xe23b4e,flatShading:true}),0,1.4,0,cap);
 add(new THREE.TorusGeometry(1.45,.32,8,18),lam(0xfff4e0),0,0,0,cap).rotation.x=Math.PI/2;
 const pom=add(new THREE.SphereGeometry(.5,10,8),lam(0xfff4e0),0,3,0,cap);
 const stars=new THREE.Group();stars.position.y=2.6;head.add(stars);stars.visible=false;
 for(let i=0;i<5;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.6,0,Math.cos(a)*1.6);stars.add(s)}
 const nb=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshLambertMaterial({color:0xbfe9ff,emissive:0x2a5a78,transparent:true,opacity:.55}));nb.position.set(0,-.2,2.2);nb.scale.setScalar(.01);nb.visible=false;head.add(nb);
 const C={g,lie,B,legs,arms,head,torso,nose,lids,eyes,mouth,cap,pom,stars,nb,parts,pj,skin,wob:0,lieK:0,open:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?RF_SIL:m);
 C.setLie=k=>{C.lieK=k;lie.rotation.x=-Math.PI/2*k;lie.position.y=2.35*k;B.position.y=-3.6*k};
 C.setEyes=k=>{C.open=k;eyes.forEach(e=>{e.visible=k>0;e.scale.set(1,Math.max(.15,k),1)});lids.forEach(l=>l.visible=k<.99)};
 C.anim=(dt,t,o={})=>{
  if(C.wob>0){C.wob-=dt;B.rotation.z=Math.sin(C.wob*25)*.12*C.wob}else B.rotation.z*=.9;
  const br=o.snore!=null?o.snore:(.5+.5*Math.sin(t*1.6));// respiration : le ventre gonfle
  torso.scale.set(1+br*.06,1.08+br*.05,.95+br*.12);mouth.scale.set(1,.25+(o.yawn?1.4:br*.5),.5);
  const w=o.walk?t*3.2:0;legs.forEach((l,i)=>l.rotation.x=o.walk?Math.sin(w+(i?Math.PI:0))*.45:0);
  arms.forEach((a,i)=>{const s=i?1:-1;if(o.sleepwalk){a.rotation.x=-1.45+Math.sin(t*2+i)*.06;a.rotation.z=.08*s}else if(o.hug){a.rotation.x=-1.2;a.rotation.z=-.55*s}else if(o.wave&&i){a.rotation.x=0;a.rotation.z=2.4+Math.sin(t*7)*.35}else{a.rotation.x=o.walk?-Math.sin(w+(i?Math.PI:0))*.35:0;a.rotation.z=.25*s}});
  B.position.y=-3.6*C.lieK+(o.walk?Math.abs(Math.sin(w))*.25:0)+(o.hop?Math.abs(Math.sin(t*7))*.8:0);
  cap.rotation.z=Math.sin(t*1.3)*.15;
  eyes.forEach((e,i)=>{e.children[0].position.x=o.dizzy?Math.sin(t*9+i*2)*.12:0});
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 C.setLie(0);C.setEyes(0);
 return C;
}
const RFM=makeRonflor();scene.add(RFM.g);RFM.g.visible=false;

/* ---------- Le gros coussin de Bip (volé, puis rendu : coussin-trampoline de la base) ---------- */
function makeCushion(s){
 const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xff8fc8,flatShading:true});
 const c=mesh(new THREE.SphereGeometry(1.2*s,16,10),m,0,.45*s,0,g);c.scale.set(1.25,.42,1.25);
 for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])mesh(new THREE.SphereGeometry(.18*s,8,6),lam(0xffe14d),x*1.05*s,.45*s,z*1.05*s,g);
 const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.35*s);st.position.y=.95*s;st.rotation.x=-Math.PI/2;g.add(st);
 return g;
}
const rfCush=makeCushion(1.3);scene.add(rfCush);rfCush.visible=false;
const RT=RF.s.tr;
const rfTrial=()=>!RF.s.film||RF.s.friend?0:!RF.s.crys[0]?1:!RF.s.crys[1]?2:!RF.s.crys[2]?3:0;

/* ---------- Le décor : le volcan en trois étages, les tremplins, le sommet ---------- */
const RFW={V:[-148,4],tiers:[],pads:[],rocks:[],stones:[],spots:[],robots:[],zs:[],rings:[]};
const rfAt=(a,r,y)=>new THREE.Vector3(RFW.V[0]+Math.sin(a)*r,y,RFW.V[1]+Math.cos(a)*r);
if(IS_MARS){
 const[vx,vz]=RFW.V;
 // on enlève les rochers naturels autour du volcan
 {const inZ=(x,z)=>Math.hypot(x-vx,z-vz)<40;for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 let y0=-1e9,ymin=1e9;for(let a=0;a<Math.PI*2;a+=.2)for(let r=0;r<=29;r+=3){const h=H(vx+Math.sin(a)*r,vz+Math.cos(a)*r);y0=Math.max(y0,h);ymin=Math.min(ymin,h)}
 RFW.y0=y0;
 const cols=[0x9a3d1e,0xa8471f,0xb9562a],tops=[0xc8693a,0xd07848,0xd98a5a];
 [[27,3.5],[19,8],[13.5,12.5]].forEach(([r,h],i)=>{const top=y0+h,bot=ymin-3;const g=new THREE.Group();g.position.set(vx,0,vz);scene.add(g);
  const cyl=mesh(new THREE.CylinderGeometry(r,r+1.6,top-bot,12+i*2),lam(cols[i],{flatShading:true}),0,(top+bot)/2,0,g);cyl.rotation.y=i*.3;
  const lid=new THREE.Mesh(new THREE.CircleGeometry(r-.05,12+i*2),lam(tops[i],{flatShading:true}));lid.rotation.x=-Math.PI/2;lid.rotation.z=i*.3;lid.position.y=top+.02;lid.receiveShadow=true;g.add(lid);
  const col=addCol(vx,vz,r+.2);col.top=top;PLATS.push({x:vx,z:vz,r:r-.3,top});
  // coulées de lave froide (décor) sur la paroi
  for(let k=0;k<5;k++){const a=k*1.3+i;const st=mesh(new THREE.BoxGeometry(1.2,h>5?4.6:4.4,.3),lam(0x5a2a1a,{flatShading:true}),Math.sin(a)*(r+.75),top-2.2,Math.cos(a)*(r+.75),g);st.rotation.y=a}
  RFW.tiers.push({r,top,g})});
 // le cratère : un bord de rochers et de la vapeur
 const T3=RFW.tiers[2];
 {const rim=mesh(new THREE.TorusGeometry(13.2,.7,6,24),lam(0x8a3418,{flatShading:true}),vx,T3.top+.2,vz,scene);rim.rotation.x=Math.PI/2;
  RFW.steam=[];for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.2,10,8),glowM(0xffffff,.0));s.position.set(vx,T3.top+1,vz);scene.add(s);RFW.steam.push({m:s,t:i*.4,v:new THREE.Vector3()})}}
 // tremplins en spirale (un par étage), chacun bloqué par une pierre ponce
 RFW.ang=[Math.PI/2,Math.PI/2+1.7,Math.PI/2+3.4];
 const padR=[31,23,16],landR=[23,16,9.5];
 RFW.ang.forEach((a,i)=>{const p0=rfAt(a,padR[i],0);const y=i===0?H(p0.x,p0.z):RFW.tiers[i-1].top;
  const g=new THREE.Group();g.position.set(p0.x,y,p0.z);scene.add(g);
  mesh(new THREE.CylinderGeometry(1.4,1.6,.35,20),lam(0x3b2f7a),0,.17,0,g);const top=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.08,20),glowM(0x52f06b));top.position.y=.38;g.add(top);
  for(let k=0;k<3;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(.9+k*.25,.04,6,24),glowM(0x52f06b,.4));r.rotation.x=Math.PI/2;r.position.y=.6+k*.5;g.add(r)}
  const L=rfAt(a+(i===2?0:.12),landR[i],RFW.tiers[i].top);
  const pad={x:p0.x,z:p0.z,y,g,top,target:{x:L.x,z:L.z,y:L.y},cd:1e9,rf:i};pads.push(pad);
  // la pierre ponce (légère, pleine de trous)
  const rg=new THREE.Group();rg.position.set(p0.x,y,p0.z);scene.add(rg);
  const rm=new THREE.MeshLambertMaterial({color:0xd8c3a5,flatShading:true});const rk=mesh(new THREE.DodecahedronGeometry(1.5,0),rm,0,1.4,0,rg);
  for(let k=0;k<7;k++){const h=new THREE.Mesh(new THREE.SphereGeometry(.22,6,5),lam(0x6a5040));const aa=k*.9;h.position.set(Math.sin(aa)*1.3,.4+Math.cos(aa*1.7)*.8,Math.cos(aa)*1.3);rk.add(h)}
  const rcol=addCol(p0.x,p0.z,1.6);if(i>0)rcol.top=y+2.8;
  RFW.pads.push(pad);RFW.rocks.push({g:rg,rk,col:rcol,x:p0.x,z:p0.z,y,i,asking:false,wob:0})});
 RFW.landTop=rfAt(RFW.ang[2],9.5,T3.top);
 // Ronflor dort au centre, la tête tournée vers ce côté
 RFW.aH=RFW.ang[2]+1.25;
 // les trois capteurs du sismomètre (épreuve 3), de plus en plus près de sa tête
 RFW.spots=[[RFW.aH-.55,11.6],[RFW.aH-.3,9.4],[RFW.aH-.1,7.4]].map(([a,r],i)=>{const p=rfAt(a,r,T3.top);const g=new THREE.Group();g.position.copy(p);scene.add(g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.08,6,24),glowM(0x52f06b,.8));ring.rotation.x=Math.PI/2;ring.position.y=.08;g.add(ring);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.35,20),new THREE.MeshBasicMaterial({color:0x52f06b,transparent:true,opacity:.15,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.y=.05;g.add(disc);
  const sen=new THREE.Group();g.add(sen);sen.visible=false;
  mesh(new THREE.SphereGeometry(.55,14,8,0,Math.PI*2,0,Math.PI/2),lam(0xd9dde8),0,.25,0,sen);mesh(new THREE.CylinderGeometry(.75,.8,.25,14),lam(0xb58a4a),0,.12,0,sen);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),glowM(0x52f06b));led.position.set(0,.85,0);sen.add(led);
  return{g,ring,disc,sen,led,x:p.x,z:p.z,i}});
 // l’écran du sismomètre (au-dessus du dernier capteur)
 {const cv=document.createElement('canvas');cv.width=256;cv.height=96;const tex=new THREE.CanvasTexture(cv);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.05),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));
  const s3=RFW.spots[2];scr.position.set(s3.x,T3.top+2.6,s3.z);scr.visible=false;scene.add(scr);RFW.scr={m:scr,cv,tex,hist:new Array(64).fill(0)}}
 // les pierres chantantes (session 2) : une par étage
 RFW.stones=[[RFW.ang[0]+.7,23.5,0],[RFW.ang[1]+.7,16.5,1],[RFW.ang[2]-1.1,10.5,2]].map(([a,r,t],i)=>{const p=rfAt(a,r,RFW.tiers[t].top);const g=new THREE.Group();g.position.copy(p);scene.add(g);
  const m=new THREE.MeshLambertMaterial({color:0x7a6a9a,emissive:0x1a1030,flatShading:true});const s=mesh(new THREE.OctahedronGeometry(.9,0),m,0,1.1,0,g);s.scale.y=1.6;
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.5,12,8),glowM(0xc77dff,0));halo.position.y=1.2;g.add(halo);
  const col=addCol(p.x,p.z,.9);col.top=p.y+2.5;
  return{g,s,m,halo,x:p.x,z:p.z,y:p.y,i,asking:false,wob:0}});
 // la pierre-carillon (phase 1 du combat), devant sa tête
 {const p=rfAt(RFW.aH,9.2,T3.top);const g=new THREE.Group();g.position.copy(p);scene.add(g);g.visible=false;
  const m=new THREE.MeshLambertMaterial({color:0xffd27a,emissive:0x5a3a00,flatShading:true});mesh(new THREE.CylinderGeometry(.9,1.1,1.2,8),m,0,.6,0,g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.09,6,28),glowM(0xffe14d,.9));ring.rotation.x=Math.PI/2;ring.position.y=1.25;g.add(ring);
  RFW.bell={g,m,ring,x:p.x,z:p.z,y:p.y}}
 // la bulle de sommeil (le « repaire ») : les trois cristaux la font éclater
 {const g=new THREE.Group();g.position.set(vx,T3.top,vz);scene.add(g);
  const bub=new THREE.Mesh(new THREE.SphereGeometry(7,20,14),new THREE.MeshLambertMaterial({color:0xc9b8ff,emissive:0x3a2a6a,transparent:true,opacity:.28,depthWrite:false}));bub.position.y=2.5;g.add(bub);
  const slots=[-1,0,1].map(k=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.45),new THREE.MeshLambertMaterial({color:0x6a7a8a,emissive:0x111111}));s.scale.y=1.4;g.add(s);return{s,k}});
  const glow=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,8),glowM(0xc77dff,.25));glow.position.y=10;g.add(glow);
  const col=addCol(vx,vz,7.2);col.top=T3.top+9;
  const fr=RFW.landTop;const L={g,door:g,slab:bub,slots:slots.map(o=>o.s),glow,x:vx,z:vz,y:T3.top,face:RFW.ang[2],fwd:new THREE.Vector3(Math.sin(RFW.ang[2]),0,Math.cos(RFW.ang[2])),col,front:[fr.x,fr.z],open:false};
  L.setSlots=n=>slots.forEach((o,i)=>{o.s.material.color.setHex(i<n?0xffd27a:0x6a7a8a);o.s.material.emissive.setHex(i<n?0xa05a10:0x111111)});
  L.openDoor=instant=>{if(L.open&&!instant)return;L.open=true;col.off=true;if(instant){g.visible=false;return}
   MSFX.bubble();SFX.poof();burst(new THREE.Vector3(vx,T3.top+3,vz),0xc9b8ff,80,10);burst(new THREE.Vector3(vx,T3.top+3,vz),0xffffff,40,7);
   const t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/500);bub.scale.setScalar(1+k*.3);bub.material.opacity=.28*(1-k);if(k<1)requestAnimationFrame(an);else g.visible=false};an()};
  L.close=()=>{L.open=false;col.off=false;g.visible=true;bub.scale.setScalar(1);bub.material.opacity=.28};
  RFW.lair=L;RF.lair=L}
 // des Ronchonbots endormis autour du volcan : ils sautent à chaque ronflement (le gag !)
 [[RFW.ang[0]-.35,34,-1],[RFW.ang[0]+.4,36,-1],[RFW.ang[0]+1.2,24,0],[RFW.ang[1]+1.1,23,0],[RFW.ang[1]+1.2,16,1],[RFW.ang[2]+2.6,40,-1]].forEach(([a,r,t],i)=>{
  const p=rfAt(a,r,0);p.y=t<0?H(p.x,p.z):RFW.tiers[t].top;const R=makeRobot();R.g.position.copy(p);R.g.rotation.y=a+Math.PI+(i%2?.4:-.4);scene.add(R.g);
  RFW.robots.push({R,p,base:p.y,vy:0,air:false,i})});
 // le coussin-trampoline de la base (récompense)
 {const bx=-24,bz=-21;const g=makeCushion(2);g.position.set(bx,H(bx,bz),bz);scene.add(g);g.visible=false;
  const pl={x:bx,z:bz,r:2.6,top:-999};PLATS.push(pl);RFW.tramp={g,pl,x:bx,z:bz,y:H(bx,bz),cd:0,sq:0}}
}
const T3top=()=>RFW.tiers[2].top;
const rfOnTop=()=>Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1])<RFW.tiers[2].r+.3&&me.p.y>T3top()-1.2;
const rfNear=r=>Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1])<r;
const rfCenter=()=>new THREE.Vector3(RFW.V[0],T3top(),RFW.V[1]);

/* ---------- Le grand ronflement (toutes les quelques secondes) ---------- */
let rfSnoreT=4;
function rfRobotsHop(k){for(const o of RFW.robots){if(!o.air){o.air=true;o.vy=(5+Math.random()*3)*k;if(Math.random()<.45)floatText(pick(['Waaah !','Bip ?!','Hiii !','Boing !']),o.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff')}}}
function rfSteam(n){for(const s of RFW.steam.slice(0,n)){s.t=0;s.m.position.set(RFW.V[0]+(Math.random()-.5)*3,T3top()+1,RFW.V[1]+(Math.random()-.5)*3);s.v.set((Math.random()-.5)*1.5,3+Math.random()*2,(Math.random()-.5)*1.5);s.m.scale.setScalar(.6)}}
function rfSnore(){
 const d=Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1]);if(d<90)MSFX.ronf();rfSteam(6);rfRobotsHop(1);
 const c=rfCenter().add(new THREE.Vector3(0,6,0));if(d<120)floatText('RRRON… PSCHHH !',c,'#ffd27a');
 if(d<70){camShake=Math.max(camShake,d<36?.5:.25)}
 // les secousses font sauter le chevalier (sans jamais de mal)
 if(d<31&&me.ground&&state==='play'&&!me.car&&!(rfTrial()===3&&rfOnTop())){me.v.y=Math.max(me.v.y,5);me.ground=false;floatText('Hop !',me.p.clone().add(new THREE.Vector3(0,2.3,0)),'#ffd27a');
  if(!RT.shakeSaid){RT.shakeSaid=true;save();setTimeout(()=>say('Ouh là ! Quand Ronflor ronfle, tout le volcan tremble… et les Ronchonbots sautent en l’air ! Ha ha !'),400)}}
 if(rfTrial()===2&&!rfShard&&RT.shards<3&&d<75)setTimeout(rfLaunchShard,500);
}

/* ---------- Épreuve 1 : l’escalade (3 tremplins, 3 pierres ponces) ---------- */
const RF_K1=['m','sp','m'],RF_K3=['sp','m','m'],RF_KN=['m','sp','m'];
function rfRockHit(o){
 o.asking=true;o.wob=.5;SFX.hit();burst(new THREE.Vector3(o.x,o.y+1.4,o.z),0xd8c3a5,24,5);floatText('Toc !',new THREE.Vector3(o.x,o.y+3.4,o.z),'#ffd27a');
 say(o.i===0?'Une pierre ponce bloque le tremplin ! Elle est pleine de petits trous, c’est de la lave refroidie. Réponds pour la pousser !':'Encore une pierre ponce sur le tremplin ! Réponds pour la faire rouler.');
 setTimeout(()=>askQ({kind:RF_K1[o.i],easy:false,title:`🦘 Pierre ponce ${o.i+1}/3 : réponds pour libérer le tremplin !`,done:first=>{o.asking=false;SAVE.stars+=first?3:1;updHUD();
  RT.pads=o.i+1;save();rfRockRoll(o);setObjective()}}),900);
}
function rfRockRoll(o,instant){
 const pad=RFW.pads[o.i];o.col.off=true;if(instant){o.g.visible=false;pad.cd=0;return}
 const out=new THREE.Vector3(o.x-RFW.V[0],0,o.z-RFW.V[1]).normalize();const p0=o.g.position.clone();const t0=performance.now();MSFX.stone();
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1300);o.g.position.copy(p0).addScaledVector(out,k*9);const gy=k<.35?o.y:H(o.g.position.x,o.g.position.z);o.g.position.y=lerp(o.g.position.y,gy,.3)+Math.abs(Math.sin(k*12))*(1-k)*1.2;o.rk.rotation.x+=.25;o.rk.rotation.z+=.1;
  if(k<1)requestAnimationFrame(an);else{burst(o.g.position.clone().add(new THREE.Vector3(0,1,0)),0xd8c3a5,30,5);SFX.poof();o.g.visible=false}};an();
 floatText('Boum, badaboum !',p0.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a');
 setTimeout(()=>{pad.cd=0;burst(new THREE.Vector3(pad.x,pad.y+.6,pad.z),0x52f06b,30,5);SFX.unlock();
  say(o.i<2?'Le tremplin est libre ! Saute dessus pour monter à l’étage suivant.':'Le dernier tremplin est libre ! Saute jusqu’au sommet du volcan !')},700);
}

/* ---------- Épreuve 2 : les éclats de cristal qui s’enfuient ---------- */
let rfShard=null;
function rfMakeShard(){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xffd27a,emissive:0xa05a10,flatShading:true});
 for(let k=0;k<3;k++){const c=mesh(new THREE.OctahedronGeometry(.32+k*.06),m,(k-1)*.28,.3+k*.1,0,g);c.scale.y=1.7;c.rotation.z=(k-1)*.4}
 const h=new THREE.Mesh(new THREE.SphereGeometry(1.1,10,8),glowM(0xffd27a,.3));h.position.y=.4;g.add(h);
 // de petits pieds qui courent (c’est un éclat très peureux !)
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.14,6,5),lam(0x3b2f7a),.2*s,-.15,0,g);
 return g}
function rfLaunchShard(){
 if(rfShard||rfTrial()!==2||RT.shards>=3)return;
 const a0=Math.atan2(me.p.x-RFW.V[0],me.p.z-RFW.V[1]);const a=a0+(Math.random()-.5)*1.6;const r=37+Math.random()*7;
 const to=rfAt(a,r,0);to.y=H(to.x,to.z);const from=rfCenter().add(new THREE.Vector3(0,2,0));
 const g=rfMakeShard();g.position.copy(from);scene.add(g);rfShard={g,from,to,t:0,st:'fly',hop:0};MSFX.ptou&&MSFX.ptou();burst(from,0xffd27a,30,6);
 floatText('Pschhh… un éclat !',from.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a');
 if(RT.shards===0)say('Le ronflement a fait sauter un éclat de cristal ! Il s’enfuit sur ses petits pieds… Attrape-le !');
}
function rfShardUpd(dt){
 const S=rfShard;if(!S)return;
 if(S.st==='fly'){S.t=Math.min(1,S.t+dt/1.8);S.g.position.lerpVectors(S.from,S.to,S.t);S.g.position.y+=Math.sin(S.t*Math.PI)*12;S.g.rotation.y+=dt*8;if(S.t>=1){S.st='run';burst(S.g.position.clone(),0xd8a070,20,4);SFX.boing()}return}
 if(state!=='play')return;
 const p=S.g.position;const dx=p.x-me.p.x,dz=p.z-me.p.z,d=Math.hypot(dx,dz);
 S.hop+=dt*10;
 if(d<8&&d>.01){const sp=AGE()<=6?2.3:3.3;let nx=p.x+dx/d*sp*dt,nz=p.z+dz/d*sp*dt;
  // il reste autour du volcan
  const rx=nx-RFW.V[0],rz=nz-RFW.V[1],rr=Math.hypot(rx,rz);const rc=clamp(rr,34,52);nx=RFW.V[0]+rx/rr*rc;nz=RFW.V[1]+rz/rr*rc;
  if(rr>51.5||rr<34.5){const t=new THREE.Vector3(-rz/rr,0,rx/rr);const sg=t.x*dx+t.z*dz>0?1:-1;nx+=t.x*sg*sp*dt;nz+=t.z*sg*sp*dt}
  p.x=nx;p.z=nz;S.g.rotation.y=Math.atan2(dx,dz);if(Math.random()<dt*2)floatText(pick(['Hiii !','Pas moi !','Zoum !']),p.clone().add(new THREE.Vector3(0,1.8,0)),'#ffd27a')}
 p.y=H(p.x,p.z)+.3+Math.abs(Math.sin(S.hop))*(d<8?.5:.15);
 if(d<1.7&&Math.abs(me.p.y-p.y)<2.6)rfCatch();
}
function rfCatch(){
 const S=rfShard;if(!S)return;rfShard=null;const p=S.g.position.clone();scene.remove(S.g);SFX.crystal();burst(p,0xffd27a,40,6);
 RT.shards++;save();const n=RT.shards;floatText(`Attrapé ! ${n}/3`,p.clone().add(new THREE.Vector3(0,2,0)),'#ffd27a');
 const fin=()=>{if(RT.shards>=3)monGiveCrystal(RF,1,me.p.clone().add(new THREE.Vector3(0,1.5,0)),'Les trois éclats se recollent : un cristal ! Épreuve 3 : remonte au sommet et pose le sismomètre de Bip près de la tête de Ronflor.');
  else say(`Bravo ! Encore ${3-n} éclat${3-n>1?'s':''}. Reste près du volcan : au prochain ronflement, un autre va sauter !`);setObjective()};
 if(n===1){fin();return}
 say(n===2?'Tu l’as attrapé ! Il gigote… Réponds pour le calmer.':'Le dernier éclat ! Réponds pour le recoller aux autres.');
 setTimeout(()=>askQ({kind:n===2?'sp':'m',easy:false,title:`💎 Éclat de cristal ${n}/3`,done:first=>{SAVE.stars+=first?3:1;updHUD();fin()}}),800);
}

/* ---------- Épreuve 3 : le sismomètre (avancer seulement pendant qu’il ronfle) ---------- */
const rfFz={ph:'snore',t:0,ref:null,grace:0};
const rfSnoreDur=()=>AGE()<=6?3.8:3,rfEyeDur=()=>AGE()<=6?1.6:2.2,rfTol=()=>AGE()<=6?1.1:.65;
function rfFreezeUpd(dt){
 const active=rfTrial()===3&&rfOnTop()&&RT.sis<3&&!rfFz.asking;
 if(!active||state!=='play'||cut){if(rfFz.ph==='eye'){rfFz.ph='snore';rfFz.t=0;RFM.setEyes(0)}return}
 rfFz.t+=dt;rfFz.grace=Math.max(0,rfFz.grace-dt);
 if(rfFz.ph==='snore'){if(rfFz.t>rfSnoreDur()&&rfFz.grace<=0){rfFz.ph='eye';rfFz.t=0;rfFz.ref=null;RFM.setEyes(.55);MSFX.hmm();
   floatText('… ?',RFM.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.5,0)),'#ffe14d');
   if(!RT.eyeSaid){RT.eyeSaid=true;save();say('Chut ! Il ouvre un œil : ne bouge plus ! Tu avances seulement quand il ronfle.')}}}
 else{
  // un petit temps pour s’arrêter (l’élan du chevalier), puis on ne bouge plus
  if(rfFz.t<(AGE()<=6?.7:.45)||!rfFz.ref)rfFz.ref=me.p.clone();
  else if(Math.hypot(me.p.x-rfFz.ref.x,me.p.z-rfFz.ref.z)>rfTol()){rfCaught();return}
  if(rfFz.t>rfEyeDur()){rfFz.ph='snore';rfFz.t=0;RFM.setEyes(0);MSFX.ronf();rfSteam(3);rfRobotsHop(.7);floatText('RRRON…',rfCenter().add(new THREE.Vector3(0,6,0)),'#ffd27a')}}
}
function rfCaught(){
 rfFz.ph='snore';rfFz.t=0;rfFz.grace=1.5;RFM.setEyes(0);MSFX.pfou();
 const hp=RFM.head.getWorldPosition(new THREE.Vector3());const dir=me.p.clone().sub(hp).setY(0);if(dir.length()<.1)dir.set(1,0,0);dir.normalize();
 const r=Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1]);const push=r>10.5?1.5:4.2;
 me.v.set(dir.x*push,6.5,dir.z*push);me.ground=false;me.padFly=.85;burst(me.p.clone().add(new THREE.Vector3(0,1,0)),0xffffff,30,5);
 floatText('PFFFOU !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#fff');
 say(pick(['Ronflor : « Mmmh… qui est là ? PFFFOU ! » Il t’a soufflé dessus en dormant ! Ne bouge pas quand il ouvre un œil.','Oups, il t’a vu bouger ! PFFFOU ! Attends le prochain ronflement pour avancer.']));
}
function rfPlant(S){
 rfFz.asking=true;S.sen.visible=true;S.sen.scale.setScalar(.01);MSFX.bipbip();SFX.hit();burst(new THREE.Vector3(S.x,T3top()+.5,S.z),0x52f06b,24,4);
 const t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/500);S.sen.scale.setScalar(k);if(k<1)requestAnimationFrame(an)};an();
 say(S.i===0?'Bip pose un capteur du sismomètre, comme la sonde InSight ! Réponds pour l’allumer.':'Encore un capteur ! Réponds pour l’allumer.');
 setTimeout(()=>askQ({kind:RF_K3[S.i],easy:false,title:`📈 Capteur ${S.i+1}/3 du sismomètre`,done:first=>{rfFz.asking=false;rfFz.ph='snore';rfFz.t=0;rfFz.grace=2;SAVE.stars+=first?3:1;updHUD();
  RT.sis=S.i+1;save();MSFX.bipbip();S.ring.material.opacity=.2;
  if(RT.sis>=3){RFW.scr.m.visible=true;MSFX.quake();camShake=.3;
   setTimeout(()=>monGiveCrystal(RF,2,new THREE.Vector3(S.x,T3top()+2,S.z),''),900);
   setTimeout(()=>say('Regarde l’écran : chaque ronflement fait une vague ! La vraie sonde InSight a enregistré des séismes sur Mars, avec un sismomètre comme celui-ci.'),300)}
  else say('Le capteur s’allume ! Avance vers le suivant… seulement quand il ronfle.');setObjective()}}),700);
}
function rfDrawScreen(t){
 const S=RFW.scr;if(!S||!S.m.visible)return;const c=S.cv.getContext('2d');
 S.hist.push(rfFz.ph==='snore'||RF.s.friend?Math.sin(t*20)*(.3+.7*Math.max(0,Math.sin(t*1.7)))*(Math.random()*.4+.6):Math.random()*.08);S.hist.shift();
 c.fillStyle='#10142a';c.fillRect(0,0,256,96);c.strokeStyle='#52f06b';c.lineWidth=3;c.beginPath();S.hist.forEach((v,i)=>{const x=i*4,y=48-v*38;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();
 c.fillStyle='#9ff3a0';c.font='700 15px sans-serif';c.fillText('SÉISMES',8,18);S.tex.needsUpdate=true;
}

/* ---------- Le film d’annonce (~22 s) ---------- */
const rfFilmBots=[];
function ronflorIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=RFM;
 const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));const side=new THREE.Vector3(f.z,0,-f.x);
 const HP=me.p.clone().addScaledVector(f,5).addScaledVector(side,1.5);HP.y=H(HP.x,HP.z);
 const GP=HP.clone().addScaledVector(f,30).addScaledVector(side,-8);GP.y=H(GP.x,GP.z);
 rfCush.visible=true;rfCush.position.copy(HP);rfCush.rotation.set(0,0,0);rfCush.scale.setScalar(1);
 C.g.visible=false;C.sil(true);C.setLie(0);C.setEyes(0);C.g.scale.setScalar(1);C.g.position.copy(GP);C.g.rotation.y=Math.atan2(HP.x-GP.x,HP.z-GP.z);
 for(let i=0;i<3;i++){const R=makeRobot();const p=HP.clone().addScaledVector(side,-4+i*3.2).addScaledVector(f,-1+i);p.y=H(p.x,p.z);R.g.position.copy(p);R.g.rotation.y=Math.atan2(me.p.x-p.x,me.p.z-p.z);scene.add(R.g);rfFilmBots.push({R,base:p.y,vy:0,air:false,cap:false})}
 const hopBots=k=>{for(const b of rfFilmBots)if(!b.cap){b.air=true;b.vy=(6+Math.random()*3)*k}};
 const updBots=dt=>{for(const b of rfFilmBots){if(b.cap){const cp=C.pom.getWorldPosition(new THREE.Vector3());b.R.g.position.copy(cp).add(v(0,-.3,0));continue}if(b.air){b.vy-=15*dt;b.R.g.position.y+=b.vy*dt;b.R.g.rotation.x+=dt*6;if(b.R.g.position.y<=b.base){b.R.g.position.y=b.base;b.air=false;b.R.g.rotation.x=0}}}};
 const snore=()=>{MSFX.ronf();film.shake=.45;hopBots(1);floatText('RRRON… PSCHHH !',C.g.position.clone().add(v(0,9.5,0)),'#ffd27a')};
 const walk=(to,dt,sp)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.1){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*3);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*sp))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 let snored=0;
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde mon gros coussin tout neuf ! Parfait pour une petite sieste… » RRRON… PSCHHH ! « Hein ? Qu’est-ce que c’est que ce bruit ? »');setTimeout(snore,2600)},
   upd(k,dt){const t=performance.now()/1000;rfCush.rotation.y=Math.sin(t)*.2;updBots(dt)},
   cam:k=>[HP.clone().addScaledVector(f,-6).addScaledVector(side,-3).add(v(0,2.8,0)),HP.clone().add(v(0,1,0))]},
  {d:5.2,on(){C.g.visible=true;snored=0;setTimeout(()=>{C.sil(false);bigText('Ronflor !');SFX.boing();burst(C.g.position.clone().add(v(0,7,0)),0xc77dff,50,8)},1200);
    say('Un géant en pyjama marche… en dormant ! C’est Ronflor ! À chaque ronflement, les Ronchonbots sautent en l’air !')},
   upd(k,dt){const t=performance.now()/1000;walk(HP,dt,3.2);C.anim(dt,t,{walk:1,sleepwalk:1});updBots(dt);
    if(k>.55&&!snored){snored=1;snore();const b=rfFilmBots[1];setTimeout(()=>{b.cap=true;floatText('Coucou !',C.pom.getWorldPosition(new THREE.Vector3()).add(v(0,1.2,0)),'#fff')},900)}},
   cam:k=>[HP.clone().addScaledVector(f,-9).addScaledVector(side,5).add(v(0,3,0)),C.g.position.clone().add(v(0,5,0))],snap:true},
  {d:4.6,on(){say('Il attrape le coussin de Bip… et il le serre comme un doudou ! Un Ronchonbot est coincé sur son bonnet ! Ha ha !')},
   upd(k,dt){const t=performance.now()/1000;walk(HP.clone().addScaledVector(f,1.5),dt,2.5);C.anim(dt,t,{walk:k<.3?1:0,hug:k>.35});updBots(dt);
    if(k>.35){const c=C.g.position.clone().add(v(0,4.4,0)).addScaledVector(new THREE.Vector3(Math.sin(C.g.rotation.y),0,Math.cos(C.g.rotation.y)),2.4);rfCush.position.lerp(c,Math.min(1,dt*5));rfCush.rotation.x=-1.2}},
   cam:k=>[C.g.position.clone().addScaledVector(f,-11).addScaledVector(side,-4).add(v(0,4,0)),C.g.position.clone().add(v(0,4.5,0))]},
  {d:4,on(){say('Hé, rends-le ! Mais il repart en dormant vers son volcan, à l’ouest…');SFX.no();setTimeout(snore,1500)},
   upd(k,dt){const t=performance.now()/1000;const away=C.g.position.clone().add(v(-30,0,-3));walk(away,dt,k<.15?0:4.2);C.anim(dt,t,{walk:1,hug:1});updBots(dt);
    const c=C.g.position.clone().add(v(0,4.4,0)).addScaledVector(new THREE.Vector3(Math.sin(C.g.rotation.y),0,Math.cos(C.g.rotation.y)),2.4);rfCush.position.copy(c)},
   cam:k=>[HP.clone().addScaledVector(f,-6).add(v(0,4,0)),C.g.position.clone().add(v(0,4,0))]},
  {d:4,on(){const T=RFW.tiers[2];C.g.position.set(RFW.V[0],T.top,RFW.V[1]);C.g.rotation.y=RFW.aH+Math.PI;C.setLie(1);
    const hp=rfAt(RFW.aH,3.2,T.top+1.2);rfCush.position.copy(hp);rfCush.rotation.set(0,0,0);
    for(const b of rfFilmBots){scene.remove(b.R.g)}rfFilmBots.length=0;
    say('Il s’endort au sommet de son volcan, tout près d’Olympus Mons. Épreuve 1 : grimpe jusqu’en haut avec les tremplins !');setTimeout(()=>{MSFX.ronf();rfSteam(6);rfRobotsHop(1)},1200)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{})},
   cam:k=>{const V=rfCenter();const a=RFW.ang[0]+.3+k*.5;return[V.clone().add(v(Math.sin(a)*55,14+k*4,Math.cos(a)*55)),V.clone().add(v(0,2,0))]},snap:true}
 ],()=>{for(const b of rfFilmBots)scene.remove(b.R.g);rfFilmBots.length=0;C.sil(false);RF.s.film=true;save();
  fadeTo(()=>{const p=rfAt(RFW.ang[0],40,0);me.p.set(p.x,H(p.x,p.z),p.z);me.v.set(0,0,0);me.yaw=RFW.ang[0]+Math.PI;camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);
   const cp=rfAt(RFW.ang[0]+.25,45,0);car.p.set(cp.x,H(cp.x,cp.z)+.6,cp.z);car.yaw=me.yaw;car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);RF.start();setObjective()},
   ()=>{setTimeout(()=>{if(state==='play'&&!cut)say('Épreuve 1 : une pierre ponce bloque le premier tremplin. Frappe-la avec ton épée !')},300)});
 });
}
RF.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(MG)&&!tour.on;
RF.intro=()=>ronflorIntro();

/* ---------- Placement selon l’avancée ---------- */
function rfPlace(){
 if(!IS_MARS)return;const fr=RF.s.friend;const C=RFM;C.g.scale.setScalar(1);C.stars.visible=false;C.nb.visible=false;C.B.rotation.set(0,0,0);
 if(fr){C.g.visible=true;C.sil(false);C.setLie(0);C.setEyes(1);const p=rfAt(RFW.aH,1,T3top());C.g.position.copy(p);C.g.rotation.y=RFW.ang[2];
  rfCush.visible=false}
 else if(RF.s.film){C.g.visible=true;C.sil(false);C.setLie(1);C.setEyes(0);C.g.position.set(RFW.V[0],T3top(),RFW.V[1]);C.g.rotation.y=RFW.aH+Math.PI;
  rfCush.visible=true;rfCush.position.copy(rfAt(RFW.aH,3.2,T3top()+1.2));rfCush.rotation.set(0,0,0);rfCush.scale.setScalar(1)}
 else{C.g.visible=false;rfCush.visible=false}
}
RF.start=()=>{
 if(!IS_MARS)return;const fr=RF.s.friend,L=RFW.lair;const started=RF.s.film&&!fr;
 const pd=fr||!RF.s.film||RF.s.crys[0]?3:RT.pads;
 RFW.rocks.forEach(o=>{o.asking=false;o.g.position.set(o.x,o.y,o.z);const gone=o.i<pd;o.g.visible=!gone;o.col.off=gone;RFW.pads[o.i].cd=gone?0:1e9});
 if(!RF.s.film&&!fr)RFW.rocks.forEach(o=>{o.g.visible=true;o.col.off=false});
 if(rfShard){scene.remove(rfShard.g);rfShard=null}
 const sd=fr||!RF.s.film||RF.s.crys[2]?3:RT.sis;
 RFW.spots.forEach(S=>{S.sen.visible=S.i<sd&&(started||fr);S.sen.scale.setScalar(1);S.ring.material.opacity=S.i<sd?.2:.8;S.g.visible=started||fr});
 RFW.scr.m.visible=(started&&RF.s.crys[2])||fr;rfFz.ph='snore';rfFz.t=0;rfFz.asking=false;
 RFW.stones.forEach(o=>{o.asking=false;o.g.visible=true;const on=RT.notes[o.i]&&!fr;o.m.color.setHex(on?0xffd27a:0x7a6a9a);o.m.emissive.setHex(on?0x7a4a10:0x1a1030)});
 RFW.bell.g.visible=false;rfClearZ();rfClearRings();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(RF));
 const T=RFW.tramp;T.g.visible=fr;T.pl.top=fr?T.y+1.15:-999;
 rfPlace();
};
RF.busy=()=>!!(rfFz.asking||(rfTrial()===3&&rfOnTop()));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
const rfStoneNext=()=>RFW.stones.find(o=>!RT.notes[o.i])||null;
RF.trials=()=>[
 {d:RF.s.crys[0],e:'🦘',t:'Grimpe sur le volcan : libère les 3 tremplins (pierres ponces)',p:`${Math.min(3,RT.pads)}/3`},
 {d:RF.s.crys[1],e:'💎',t:'Attrape les 3 éclats de cristal qui s’enfuient',p:`${Math.min(3,RT.shards)}/3`},
 {d:RF.s.crys[2],e:'📈',t:'Pose les 3 capteurs du sismomètre (bouge seulement quand il ronfle)',p:`${Math.min(3,RT.sis)}/3`}];
RF.target=()=>{
 const tr=rfTrial();const far=!rfNear(48);
 if(tr===1){if(RT.pads<3){const o=RFW.rocks[RT.pads];return[o.x,o.z,far?'Épreuve 1 : va au volcan de Ronflor, à l’ouest':`Épreuve 1 : frappe la pierre ponce qui bloque le tremplin (${RT.pads}/3)`]}
  // tous les tremplins sont libres : on vise le prochain tremplin selon l’étage
  const lv=me.p.y>RFW.tiers[1].top-.8?2:me.p.y>RFW.tiers[0].top-.8?1:0;const pd=RFW.pads[lv];return[pd.x,pd.z,'Saute de tremplin en tremplin jusqu’au sommet !']}
 if(tr===2){if(rfShard&&rfShard.st==='run')return[rfShard.g.position.x,rfShard.g.position.z,`Épreuve 2 : attrape l’éclat de cristal ! (${RT.shards}/3)`];
  const p=rfAt(Math.atan2(me.p.x-RFW.V[0],me.p.z-RFW.V[1]),39,0);return[p.x,p.z,`Épreuve 2 : reste au pied du volcan, un éclat va sauter au prochain ronflement (${RT.shards}/3)`]}
 if(tr===3){if(!rfOnTop()){const lv=me.p.y>RFW.tiers[1].top-.8?2:me.p.y>RFW.tiers[0].top-.8?1:0;const pd=RFW.pads[lv];return[pd.x,pd.z,'Épreuve 3 : remonte au sommet avec les tremplins']}
  const S=RFW.spots[Math.min(2,RT.sis)];return[S.x,S.z,rfFz.ph==='eye'?'Ne bouge plus ! Il a ouvert un œil…':`Avance pendant qu’il ronfle, puis frappe dans le cercle vert (${RT.sis}/3)`]}
 return null;
};
RF.target2=()=>{const o=rfStoneNext();if(o){if(o.i>0&&me.p.y<RFW.tiers[o.i-1].top-.8){const pd=RFW.pads[0];return[pd.x,pd.z,`Session 2 : monte sur le volcan et trouve les pierres chantantes (${RT.notes.filter(Boolean).length}/3)`]}
  return[o.x,o.z,`Session 2 : frappe la pierre chantante, une note de la berceuse (${RT.notes.filter(Boolean).length}/3)`]}
 if(!rfOnTop()){const lv=me.p.y>RFW.tiers[1].top-.8?2:me.p.y>RFW.tiers[0].top-.8?1:0;const pd=RFW.pads[lv];return[pd.x,pd.z,'Monte au sommet du volcan : réveille Ronflor en douceur !']}
 return[RFW.V[0],RFW.V[1],'Approche-toi de Ronflor pour le réveiller !']};
RF.map=(c,tx,tz)=>{
 if(!RF.s.film)return;c.font='20px sans-serif';const tr=rfTrial();
 if(tr===1&&RT.pads<3){const o=RFW.rocks[RT.pads];c.fillText('🦘',tx(o.x),tz(o.z))}
 if(tr===2&&rfShard)c.fillText('💎',tx(rfShard.g.position.x),tz(rfShard.g.position.z));
 if(tr===3){const S=RFW.spots[Math.min(2,RT.sis)];c.fillText('📈',tx(S.x),tz(S.z))}
 if(monSession(RF)===2){const o=rfStoneNext();if(o)c.fillText('🎵',tx(o.x),tz(o.z))}
 c.fillText(RF.s.friend||monSession(RF)===2?'😴':'💤',tx(RFW.V[0]),tz(RFW.V[1]));
};
function rfStoneHit(o){
 o.asking=true;o.wob=.6;MSFX.note(o.i*2);SFX.hit();burst(new THREE.Vector3(o.x,o.y+1.4,o.z),0xc77dff,30,5);floatText('♪ ♫',new THREE.Vector3(o.x,o.y+3.4,o.z),'#e0c8ff');
 say(o.i===0?'Une pierre chantante ! Elle garde une note de la berceuse de Ronflor. Réponds pour la libérer !':'Encore une note de la berceuse ! Réponds pour la libérer.');
 setTimeout(()=>askQ({kind:RF_KN[o.i],easy:false,title:`🎵 Note ${o.i+1}/3 de la berceuse`,done:first=>{o.asking=false;SAVE.stars+=first?3:1;updHUD();RT.notes[o.i]=true;save();
  o.m.color.setHex(0xffd27a);o.m.emissive.setHex(0x7a4a10);for(let k=0;k<3;k++)setTimeout(()=>MSFX.note(o.i*2+k),k*220);
  const p=new THREE.Vector3(o.x,o.y+2,o.z);burst(p,0xffd27a,40,6);wave(p,0xc77dff);
  const n=RT.notes.filter(Boolean).length;say(n<3?`Bip garde la note dans sa boîte à musique. ${n} sur 3 ! Monte à l’étage suivant.`:'La berceuse est complète ! Monte au sommet : on va réveiller Ronflor tout doucement.');setObjective()}}),800);
}
RF.strike=R=>{
 if(!IS_MARS||me.monHit||fight.on)return false;
 const tr=rfTrial();
 if(tr===1&&RT.pads<3){const o=RFW.rocks[RT.pads];if(!o.asking&&Math.hypot(o.x-me.p.x,o.z-me.p.z)<R+1.9&&Math.abs(me.p.y-o.y)<2.5){me.monHit=true;rfRockHit(o);return true}}
 if(tr===3&&RT.sis<3&&!rfFz.asking&&rfOnTop()){const S=RFW.spots[RT.sis];if(Math.hypot(S.x-me.p.x,S.z-me.p.z)<1.7){me.monHit=true;rfPlant(S);return true}}
 if(monSession(RF)===2){const o=rfStoneNext();if(o&&!o.asking&&Math.hypot(o.x-me.p.x,o.z-me.p.z)<R+1.6&&Math.abs(me.p.y-o.y)<2.5){me.monHit=true;rfStoneHit(o);return true}}
 return false;
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>{const S=RFW.spots[Math.min(2,RT.sis)];return new THREE.Vector3(S.x,0,S.z)},r:1.6,icon:'📈',label:'Poser',cond:()=>!me.car&&rfTrial()===3&&RT.sis<3&&!rfFz.asking&&rfOnTop()&&monCur()===RF,act:()=>rfPlant(RFW.spots[RT.sis])});
 ITEMS.push({pos:()=>new THREE.Vector3(RFW.lair.front[0],0,RFW.lair.front[1]),r:4,icon:'😴',label:'Ronflor',cond:()=>!me.car&&RF.s.film&&!RF.s.friend&&!fight.on&&rfOnTop()&&monSession(RF)!==1,act:()=>{
  const se=monSession(RF);if(se===2){say(rfStoneNext()?'Il dort trop fort ! Il faut d’abord les trois notes de la berceuse, dans les pierres chantantes du volcan.':'Approche-toi : on le réveille en douceur !');return}
  say(`Chut… Ronflor dort dans sa bulle de sommeil. Elle éclatera dans ${monWaitMin(RF)} minute${monWaitMin(RF)>1?'s':''}, ou à ta prochaine visite.`);MSFX.ronf()}});
 ITEMS.push({pos:()=>RFM.g.position,r:6,icon:'😴',label:'Ronflor',cond:()=>!me.car&&RF.s.friend&&!fight.on&&!tour.on&&rfOnTop(),act:()=>{
  RFM.wob=.6;MSFX.yawn();
  say(pick(['Ronflor : « Ahhh… bien dormi ! Tu savais ? Olympus Mons, le plus haut volcan du système solaire, est sur Mars. Environ 22 kilomètres de haut ! »','Ronflor : « Quand je ronfle, le sol tremble. La sonde InSight a écouté les vrais séismes de Mars ! »','Ronflor : « Ton coussin-trampoline t’attend à la base. Boiiing ! »','Ronflor : « RRRON… Oh pardon, je m’étais rendormi debout. »']))}});
}

/* ---------- Session 2 : le réveil en douceur, en 3 phases ---------- */
const RFF={introT:0,beat:0,beatHit:false,streak:0,ringT:0,jumped:0,bub:0,bubT:0,zT:0,popped:0,sleepy:0,said:false};
function rfZ(){const g=new THREE.Group();const m=glowM(0xc9b8ff,.95);
 const a=new THREE.Mesh(new THREE.BoxGeometry(.9,.18,.18),m);a.position.y=.45;g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.9,.18,.18),m);b.position.y=-.45;g.add(b);
 const c=new THREE.Mesh(new THREE.BoxGeometry(1.15,.18,.18),m);c.rotation.z=.9;g.add(c);return g}
function rfClearZ(){for(const z of RFW.zs)scene.remove(z.g);RFW.zs.length=0}
function rfClearRings(){for(const r of RFW.rings)scene.remove(r.m);RFW.rings.length=0}
const rfBellPer=()=>AGE()<=6?1.9:1.55;
const rfBellOk=()=>{const k=RFF.beat/rfBellPer();return AGE()<=6?(k>.55||k<.2):(k>.68||k<.14)};
RF.fight={
 pos:()=>rfCenter(),rad:()=>4.4,
 hint:()=>fight.mode==='stun'?'Vite, chatouille-lui le nez avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'La bulle de sommeil éclate…':RF.fight.phases[fight.ph].hint,
 start(){const L=RFW.lair;L.openDoor();RFM.g.visible=true;RFM.setLie(1);RFM.setEyes(0);RFF.introT=0;Music.boss(true);
  rfCush.visible=true;say('La bulle de sommeil éclate ! Ronflor dort toujours… On va le réveiller tout en douceur, sans lui faire peur.',true)},
 stun(on){RFM.stars.visible=false;RFM.setEyes(on?1:0);if(on){RFM.nb.visible=false;rfClearZ();rfClearRings();RFW.bell.g.visible=false;MSFX.yawn()}},
 ouch(){MSFX.sneeze();RFM.wob=1;floatText(pick(['Hi hi hi !','Ça chatouille !','Atchoum… hi hi !']),RFM.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.5,0)),'#ffd27a')},
 upd(dt,t){
  if(fight.mode==='intro'){RFF.introT+=dt;if(RFF.introT>3)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';
  if(st&&Math.random()<dt*.7)floatText(pick(['Mmmh… ?','Hein… c’est le matin ?','Bâââille…']),RFM.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.6,0)),'#ffd27a');
  RFM.anim(dt,t,{yawn:st&&Math.sin(t*2)>.3,snore:st?.3:null});
 },
 phases:[
  {intro:'Phase 1 : joue sa berceuse ! Frappe la pierre-carillon pile quand le cercle doré la touche. Chaque bonne note le berce… et il ouvre les yeux.',hint:'Frappe la pierre-carillon quand le cercle la touche',nope:'Joue d’abord la berceuse sur la pierre-carillon !',
   begin(){RFF.beat=0;RFF.beatHit=false;RFF.streak=0;RFW.bell.g.visible=true},again(){RFF.beat=0;RFF.beatHit=false;RFF.streak=0;RFW.bell.g.visible=true},
   upd(dt,t){const B=RFW.bell;const per=rfBellPer();const prev=RFF.beat;RFF.beat=(RFF.beat+dt)%per;if(RFF.beat<prev){RFF.beatHit=false;MSFX.drip&&MSFX.drip()}
    const k=RFF.beat/per;B.ring.scale.setScalar(lerp(3.4,1,k));B.ring.material.opacity=.4+k*.6;B.m.emissive.setHex(rfBellOk()?0xb07a10:0x5a3a00)},
   strike(R){const B=RFW.bell;if(Math.hypot(B.x-me.p.x,B.z-me.p.z)>R+1.8)return false;me.monHit=true;const need=AGE()<=6?3:4;
    if(RFF.beatHit)return true;
    if(rfBellOk()){RFF.beatHit=true;RFF.streak++;MSFX.note(RFF.streak*2-1);burst(new THREE.Vector3(B.x,B.y+1.6,B.z),0xffe14d,24,5);floatText(['♪','♪ ♫','♪ ♫ ♪','♫ ♪ ♫ ♪'][Math.min(3,RFF.streak-1)],new THREE.Vector3(B.x,B.y+3,B.z),'#ffd27a');
     if(RFF.streak>=need){B.g.visible=false;for(let i=0;i<4;i++)setTimeout(()=>MSFX.note(7-i),i*200);fightStun('Quelle jolie berceuse ! Il sourit… et ouvre les yeux, tout endormi. Chatouille-lui le nez avec ton épée !')}
     else if(RFF.streak===1)say(`Bonne note ! Encore ${need-1}, toujours en rythme.`)}
    else{RFF.streak=Math.max(0,RFF.streak-1);SFX.no();floatText('Trop tôt !',new THREE.Vector3(B.x,B.y+3,B.z),'#ffe14d');if(!RFF.said){RFF.said=true;say('Trop tôt ! Attends que le cercle doré touche la pierre, puis frappe.')}}
    return true}},
  {intro:'Phase 2 : il ronfle fort ! Chaque ronflement fait une onde par terre : saute par-dessus. Ensuite, éclate sa bulle de nez avec ton épée !',hint:'Saute par-dessus les ondes, puis éclate la bulle de nez',nope:'Saute d’abord par-dessus les ondes de ronflement !',
   begin(){RFF.ringT=1.5;RFF.jumped=0;RFF.bub=0;RFM.nb.visible=false;rfClearRings()},again(){RFF.ringT=2;RFF.jumped=0;RFF.bub=0;RFM.nb.visible=false;rfClearRings()},
   upd(dt,t){const need=AGE()<=6?2:3;const C=rfCenter();const top=T3top();
    if(RFF.bub>0){RFF.bubT+=dt;const s=Math.min(1.3,.2+RFF.bubT*.6)*(1+Math.sin(t*5)*.08);RFM.nb.scale.setScalar(s);if(RFF.bubT>8){RFF.bub=0;RFM.nb.visible=false;RFF.jumped=need-1;MSFX.ronf();say('Oh, la bulle a éclaté toute seule… Il ronfle encore ! Saute par-dessus une onde de plus.')}return}
    RFF.ringT-=dt;if(RFF.ringT<=0&&state==='play'&&RFW.rings.length<2){RFF.ringT=AGE()<=6?4.2:3.4;MSFX.ronf();RFM.wob=.4;camShake=.25;
     const m=new THREE.Mesh(new THREE.TorusGeometry(1,.18,6,40),glowM(0xffb86b,.9));m.rotation.x=Math.PI/2;m.position.set(C.x,top+.25,C.z);scene.add(m);RFW.rings.push({m,r:4.6,last:4.6});floatText('RRRON !',C.clone().add(new THREE.Vector3(0,6,0)),'#ffd27a')}
    for(let i=RFW.rings.length-1;i>=0;i--){const o=RFW.rings[i];o.last=o.r;o.r+=dt*(AGE()<=6?4.5:5.5);o.m.scale.setScalar(o.r);o.m.material.opacity=.9*(1-(o.r-4.6)/10);
     const dh=Math.hypot(me.p.x-C.x,me.p.z-C.z);
     if(state==='play'&&dh>o.last&&dh<=o.r&&Math.abs(me.p.y-top)<4){
      if(me.p.y>top+.45){RFF.jumped++;SFX.ok();floatText('Hop ! Bien sauté !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#52f06b');
       if(RFF.jumped>=need){rfClearRings();RFF.bub=1;RFF.bubT=0;RFM.nb.visible=true;MSFX.bubble();say('Regarde : une bulle de nez ! Vite, éclate-la avec ton épée !')}}
      else{me.v.y=6.5;me.ground=false;SFX.boing();floatText('Boiing ! Saute !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff')}}
     if(o.r>14.5){scene.remove(o.m);RFW.rings.splice(i,1)}}},
   strike(R){if(!RFF.bub)return false;const hp=RFM.nb.getWorldPosition(new THREE.Vector3());if(Math.hypot(hp.x-me.p.x,hp.z-me.p.z)>R+2.6)return false;me.monHit=true;
    RFF.bub=0;RFM.nb.visible=false;MSFX.popz();SFX.poof();burst(hp,0xbfe9ff,50,7);floatText('POP !',hp.clone().add(new THREE.Vector3(0,1.5,0)),'#bfe9ff');camShake=.25;
    fightStun('POP ! La bulle éclate sur son nez ! Il sursaute et ouvre les yeux. Chatouille-lui le nez, vite !');return true}},
  {intro:'Phase 3 : il bâille et des Z s’envolent… S’ils montent jusqu’au ciel, il se rendort ! Éclate les Z avec ton épée.',hint:'Éclate les Z avant qu’ils s’envolent',nope:'Éclate d’abord les Z !',
   begin(){RFF.zT=1;RFF.popped=0;RFF.sleepy=0;rfClearZ()},again(){RFF.zT=1.2;RFF.popped=0;RFF.sleepy=0;rfClearZ()},
   upd(dt,t){const top=T3top();RFF.zT-=dt;
    if(RFF.zT<=0&&state==='play'&&RFW.zs.length<4){RFF.zT=AGE()<=6?1.7:1.3;const hp=RFM.head.getWorldPosition(new THREE.Vector3());const g=rfZ();g.position.copy(hp).add(new THREE.Vector3(0,.5,0));scene.add(g);
     const a=Math.random()*Math.PI*2;RFW.zs.push({g,v:new THREE.Vector3(Math.sin(a)*1.3,AGE()<=6?.25:.3,Math.cos(a)*1.3),ph:Math.random()*6});MSFX.snore()}
    for(let i=RFW.zs.length-1;i>=0;i--){const z=RFW.zs[i];if(state==='play'){z.g.position.addScaledVector(z.v,dt);const C=rfCenter();const dx=z.g.position.x-C.x,dz=z.g.position.z-C.z;if(Math.hypot(dx,dz)>12.5){z.v.x*=-.6;z.v.z*=-.6}}
     z.g.rotation.y=Math.sin(t*2+z.ph)*.6;z.g.position.y+=Math.sin(t*3+z.ph)*.004;
     if(z.g.position.y>top+6.8){scene.remove(z.g);RFW.zs.splice(i,1);RFF.sleepy++;floatText('z z z…',z.g.position.clone(),'#c9b8ff');
      if(RFF.sleepy>=4){RFF.sleepy=0;RFF.popped=Math.max(0,RFF.popped-1);MSFX.ronf();say('Trop de Z se sont envolés… il se rendort un peu ! Éclate-les plus vite.')}}}},
   strike(R){let best=null,bd=1e9;for(const z of RFW.zs){const d=Math.hypot(z.g.position.x-me.p.x,z.g.position.z-me.p.z);if(d<R+1.3&&Math.abs(z.g.position.y-(me.p.y+1.2))<3.8&&d<bd){bd=d;best=z}}
    if(!best)return false;me.monHit=true;scene.remove(best.g);RFW.zs.splice(RFW.zs.indexOf(best),1);MSFX.popz();burst(best.g.position.clone(),0xc9b8ff,24,5);
    RFF.popped++;const need=AGE()<=6?4:5;floatText(`Pop ! ${RFF.popped}/${need}`,best.g.position.clone().add(new THREE.Vector3(0,1,0)),'#e0c8ff');
    if(RFF.popped>=need){rfClearZ();fightStun('Plus aucun Z ! Ronflor s’étire… il est presque réveillé ! Une dernière chatouille sur le nez !')}
    return true}}
 ],
 win(done){
  rfClearZ();rfClearRings();RFW.bell.g.visible=false;RFM.nb.visible=false;RFM.stars.visible=false;RFM.setEyes(1);MSFX.yawn();
  const p=rfCenter().add(new THREE.Vector3(0,4,0));burst(p,0xffd27a,60,7);burst(p,0xc77dff,40,6);bigText('Réveillé !');
  RF.s.friend=true;RF.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Ronflor : « Ahhhhh… Quel bon dodo ! Oh ? Le coussin de Bip ? Oh là là, j’ai encore marché en dormant ! Pardon ! Je vais en faire un super trampoline pour ta base ! »',true);
  setTimeout(()=>{fadeTo(()=>{rfPlace();rfCush.visible=false;const T=RFW.tramp;me.p.set(T.x+5,H(T.x+5,T.z+3),T.z+3);me.v.set(0,0,0);me.yaw=Math.atan2(T.x-me.p.x,T.z-me.p.z);hero.g.position.copy(me.p)},()=>rfRewardFilm(done))},6500);
 }
};
// le coussin-trampoline arrive à la base (le « wow » de la récompense)
function rfRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const T=RFW.tramp;const TP=v(T.x,T.y,T.z);
 T.g.visible=true;T.g.scale.setScalar(.01);
 playFilm([
  {d:3.6,on(){SFX.unlock();say('Pouf ! Le coussin de Ronflor atterrit à côté de la base… il devient un coussin-trampoline géant !')},
   upd(k,dt){T.g.scale.setScalar(Math.min(1,k*1.6)*(1+Math.sin(k*20)*.08*(1-k)));if(Math.random()<dt*10)burst(TP.clone().add(v(0,1.5,0)),0xff8fc8,6,4)},
   cam:k=>[TP.clone().add(v(9,5,9)),TP.clone().add(v(0,1,0))],snap:true},
  {d:5,on(){T.pl.top=T.y+1.15;SFX.win();say('Saute dessus : BOIIING ! On rebondit jusqu’au ciel ! Bip fait aussi des bonds en riant.');
    for(let i=0;i<4;i++)setTimeout(()=>{SFX.boing();burst(TP.clone().add(v(0,6+i,0)),[0xff8fc8,0xffd23d,0xc77dff,0x9ff3ff][i],50,8)},i*900)},
   upd(k,dt){const t=performance.now()/1000;me.p.set(T.x,T.y+1.15+Math.abs(Math.sin(t*2.6))*7,T.z);hero.g.position.copy(me.p);hero.g.rotation.y=t*2},
   cam:k=>[TP.clone().add(v(Math.sin(k*2)*12,6,Math.cos(k*2)*12)),TP.clone().add(v(0,4,0))]}
 ],()=>{me.p.set(T.x+4,H(T.x+4,T.z),T.z);me.v.set(0,0,0);hero.g.position.copy(me.p);
  showFriendCard(RF,()=>showTeaser(RF.next,()=>{done();say('Ronflor est maintenant ton ami : il fait la sieste au sommet de son volcan. Et certains jours, il viendra jouer au boss du jour !')}))});
}

/* ---------- Mise à jour ---------- */
let rfIdle=0,rfStoneSaid=false;
RF.upd=(dt,t)=>{
 if(!IS_MARS)return;
 const tr=rfTrial();const C=RFM;
 // les Ronchonbots endormis retombent (et se rendorment)
 for(const o of RFW.robots){if(o.air){o.vy-=GRAV*dt;o.R.g.position.y+=o.vy*dt;o.R.g.rotation.x+=dt*5;if(o.R.g.position.y<=o.base){o.R.g.position.y=o.base;o.air=false;o.R.g.rotation.x=0;burst(o.R.g.position.clone(),0xe08a57,6,2)}}else o.R.b.position.y=.86+Math.sin(t*1.5+o.i)*.03}
 for(const s of RFW.steam){s.t+=dt;if(s.t<2.5){s.m.position.addScaledVector(s.v,dt);s.m.scale.setScalar(.6+s.t*1.2);s.m.material.opacity=.35*(1-s.t/2.5)}else s.m.material.opacity=0}
 RFW.rocks.forEach(o=>{if(o.wob>0){o.wob-=dt;o.rk.rotation.z=Math.sin(o.wob*30)*.15*o.wob}if(o.g.visible&&tr===1&&o.i===RT.pads)o.rk.material.emissive.setHex(Math.sin(t*5)>0?0x3a2a10:0)});
 RFW.stones.forEach(o=>{const on=monSession(RF)===2&&!RT.notes[o.i];o.halo.material.opacity=on?.25+Math.sin(t*4+o.i)*.1:0;o.s.rotation.y+=dt*(on?1.5:.3);if(o.wob>0){o.wob-=dt;o.s.rotation.z=Math.sin(o.wob*30)*.2*o.wob}});
 RFW.spots.forEach(S=>{if(S.sen.visible)S.led.material.color.setHex(Math.sin(t*6+S.i)>0?0x52f06b:0x1a5a2a);if(tr===3&&S.i===RT.sis)S.ring.material.color.setHex(rfFz.ph==='eye'?0xff6f61:0x52f06b)});
 rfDrawScreen(t);
 // le coussin-trampoline de la base
 {const T=RFW.tramp;T.cd-=dt;if(T.g.visible){T.sq=Math.max(0,T.sq-dt*3);T.g.scale.set(1+T.sq*.15,1-T.sq*.35,1+T.sq*.15);
  if(RF.s.friend&&state==='play'&&!me.car&&T.cd<=0&&me.ground&&Math.hypot(me.p.x-T.x,me.p.z-T.z)<2.6&&me.p.y>T.y+.6){T.cd=.5;T.sq=1;me.v.y=Math.sqrt(2*GRAV*13);me.ground=false;SFX.boing();burst(me.p.clone(),0xff8fc8,24,5);floatText(pick(['BOIIING !','Youpiii !','Jusqu’au ciel !']),me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ff8fc8')}}}
 if(film.on)return;
 rfShardUpd(dt);
 // l’épreuve 1 est finie quand on arrive au sommet
 if(tr===1&&RT.pads>=3&&rfOnTop()&&state==='play'&&!cut){RT.top=true;monGiveCrystal(RF,0,me.p.clone().add(new THREE.Vector3(0,1.6,0)),'Tu es au sommet du volcan ! Épreuve 2 : chaque ronflement fait sauter un éclat de cristal. Il s’enfuit au pied du volcan : attrape-le !');rfSnoreT=Math.min(rfSnoreT,3)}
 rfFreezeUpd(dt);
 if(fight.on)return;
 const L=RFW.lair;if(!RF.s.friend)L.setSlots(monCrys(RF));L.glow.material.opacity=.18+Math.sin(t*3)*.08;L.slots.forEach((s,i)=>{const a=t*.6+i*2.1;s.position.set(Math.sin(a)*4,8.5+Math.sin(t*2+i)*.3,Math.cos(a)*4);s.rotation.y+=dt*2});
 // le grand ronflement régulier (sauf pendant l’épreuve du sismomètre au sommet)
 if(RF.s.film&&!RF.s.friend&&state==='play'&&!cut&&!(tr===3&&rfOnTop())){rfSnoreT-=dt;if(rfSnoreT<=0){rfSnoreT=AGE()<=6?7:8;rfSnore()}}
 // il dort au sommet, ou il fait coucou une fois ami
 if(RF.s.film&&!RF.s.friend){const ph=(t%2.6)/2.6;C.anim(dt,t,{snore:tr===3&&rfOnTop()?(rfFz.ph==='snore'?.5+.5*Math.sin(rfFz.t*4):0):ph})}
 else if(RF.s.friend){C.anim(dt,t,{wave:rfNear(30)});rfIdle+=dt;if(rfIdle>14&&state==='play'&&rfNear(40)){rfIdle=0;MSFX.yawn();floatText(pick(['Coucou !','Bâââille…','RRRON… oh, pardon !']),C.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.5,0)),'#ffd27a')}}
 // session 2 : une fois les trois notes, on arrive au sommet et le réveil commence
 if(RF.s.film&&!RF.s.friend&&state==='play'&&!cut&&monSession(RF)===2){
  if(!rfStoneNext()&&rfOnTop()&&Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1])<12.5)fightStart(RF);
  else if(!rfStoneSaid&&rfNear(40)){rfStoneSaid=true;say('Le repaire est ouvert ! Mais Ronflor dort trop fort. Trouve les 3 pierres chantantes du volcan : elles gardent les notes de sa berceuse.')}}
};

/* ---------- Boss du jour : Ronflor rejoint le Professeur Tourbillon et ses amis (à tour de rôle) ---------- */
RF.daily={n:'Ronflor',e:'😴',ball:0xc77dff,
 hello:'Ronflor : « Bâââille… Aujourd’hui, c’est moi le boss du jour ! Mais je suis un peu endormi… » Attends qu’il ait le tournis, puis frappe !',
 stun:['Il s’est endormi debout ! Vite, frappe !','Il bâille très fort ! Maintenant !','RRRON… il ronfle ! Vas-y !'],win:'Ronflor rit en bâillant : « Hi hi, quel bon réveil ! »',
 hitT:'Frappe Ronflor, il dort debout !',waitT:'Ronflor : attends qu’il ait le tournis',goT:'Va jouer avec Ronflor, le boss du jour',stepT:'Bats Ronflor, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeRonflor();C.setEyes(1);C.g.scale.setScalar(.42);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.setEyes(phase==='dizzy'?.35:1);C.anim(dt,t,{dizzy:phase==='dizzy',walk:phase==='spin'||phase==='flee'?1:0,hop:phase==='flee',yawn:phase==='dizzy'&&Math.sin(t*2)>0});
  if(phase==='spin')C.g.rotation.y+=dt*10;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*1){MSFX.snore();floatText('Z z z…',tm.p.clone().add(new THREE.Vector3(0,4.5,0)),'#c9b8ff')}}};
jeuTest({RT,RFW,RFM,RFF,rfFz,get rfShard(){return rfShard},get rfTrial(){return rfTrial()},rfCatch,rfLaunchShard,rfSnore,rfPlant,rfOnTop});
