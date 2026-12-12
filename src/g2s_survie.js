/* ================= SURVIE SUR MARS : BASE, PANNEAUX SOLAIRES, OXYGÈNE (jour 1) =================
   Seulement sur Mars. Jamais de défaite : si la réserve d'oxygène se vide, Bip ramène l'enfant au dôme. */
const SV_DEF={on:null,o2:1,panels:false,dust:[1,1,1,1],tech:[],warned:false};
SAVE.sv=Object.assign(JSON.parse(JSON.stringify(SV_DEF)),SAVE.sv||{});
const SV=SAVE.sv;
// Les sauvegardes déjà avancées sautent l'étape des panneaux
if(!SV.panels&&(SAVE.camp||SAVE.crys.some(Boolean)||SAVE.boss)){SV.panels=true;SV.dust=[0,0,0,0]}
const svMode=()=>SV.on==null?(AGE()<=6?'douce':'normale'):SV.on;// 'off' | 'douce' | 'normale'
const svOn=()=>!IS_MOON&&svMode()!=='off'&&SV.panels;
const O2_TIME={douce:420,normale:220};// secondes dehors pour une réserve pleine
const TECH=[
 {id:'solaire',t:'L’énergie du Soleil',e:'☀️',s:'La base marche grâce à des panneaux solaires. Quand la poussière les recouvre, ils fabriquent beaucoup moins d’électricité.',m:'Sur Mars, de vrais robots comme Spirit et Opportunity ont perdu de l’énergie à cause de la poussière… et parfois un coup de vent a nettoyé leurs panneaux !'},
 {id:'oxygene',t:'Fabriquer de l’oxygène',e:'🫁',s:'L’air de Mars est surtout fait de dioxyde de carbone : on ne peut pas le respirer. L’oxygénateur le transforme en oxygène.',m:'En 2021, un petit appareil appelé MOXIE, à bord du rover Perseverance, a vraiment fabriqué de l’oxygène sur Mars.'},
 {id:'combinaison',t:'La combinaison spatiale',e:'🧑‍🚀',s:'Dehors, tu portes une combinaison avec une réserve d’oxygène. Elle te protège aussi du froid.',m:'L’air de Mars est plus de cent fois moins épais que celui de la Terre : sans combinaison, impossible de respirer.'}
];
const base={};
const panels=[];
if(!IS_MOON){
 const bx=P.base[0],bz=P.base[1],BY=H(bx,bz);const g=new THREE.Group();g.position.set(bx,BY,bz);scene.add(g);base.g=g;base.p=[bx,bz];
 // dôme de verre
 const dome=new THREE.Mesh(new THREE.SphereGeometry(8,32,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));g.add(dome);
 mesh(new THREE.TorusGeometry(8,.35,8,40),lam(0xf5efe3),0,.3,0,g).rotation.x=Math.PI/2;
 for(let i=0;i<6;i++){const a=i*Math.PI/3;const rib=new THREE.Mesh(new THREE.TorusGeometry(8,.07,6,24,Math.PI/2),lam(0xf5efe3));rib.rotation.set(0,a,Math.PI/2);rib.position.y=0;g.add(rib)}
 // porte tournée vers le vaisseau
 const toShip=Math.atan2(P.ship[0]-bx,P.ship[1]-bz);const door=new THREE.Group();door.rotation.y=toShip;g.add(door);
 mesh(new THREE.BoxGeometry(3.4,3.6,.5),lam(0xf08a3c),0,1.8,7.8,door);const hole=new THREE.Mesh(new THREE.PlaneGeometry(2.4,3),new THREE.MeshBasicMaterial({color:0x7fe3ff,transparent:true,opacity:.35}));hole.position.set(0,1.6,8.06);door.add(hole);
 // oxygénateur
 const ox=new THREE.Group();ox.position.set(-2.5,0,-2);g.add(ox);
 mesh(new THREE.CylinderGeometry(1.1,1.3,2.6,16),lam(0xf5efe3),0,1.3,0,ox);mesh(new THREE.TorusGeometry(1.12,.08,6,20),lam(0x38d9f5),0,2.1,0,ox).rotation.x=Math.PI/2;
 const fan=new THREE.Group();fan.position.set(0,2.75,0);ox.add(fan);for(let i=0;i<3;i++){const b=mesh(new THREE.BoxGeometry(1.6,.06,.3),lam(0x3b2f7a),0,0,0,fan);b.rotation.y=i*Math.PI/3}
 const oxLight=new THREE.Mesh(new THREE.SphereGeometry(.35,12,8),new THREE.MeshBasicMaterial({color:0x444455}));oxLight.position.set(0,1.4,1.15);ox.add(oxLight);
 base.ox=ox;base.fan=fan;base.oxLight=oxLight;base.oxPos=[bx-2.5,bz-2];
 // lampes du dôme (s'allument quand la base a de l'énergie)
 base.lamps=[0,1,2,3].map(i=>{const a=i*Math.PI/2+.4;const l=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),new THREE.MeshBasicMaterial({color:0x444455}));l.position.set(Math.sin(a)*6.6,2.4,Math.cos(a)*6.6);g.add(l);return l});
 // un petit potager pour plus tard, des caisses
 mesh(new THREE.BoxGeometry(3,.6,1.2),lam(0x8a5a32),3,.3,-3,g);mesh(new THREE.BoxGeometry(1,1,1),lam(0xb58a4a),3.5,.5,2.5,g);
 addCol(bx-2.5,bz-2,1.4);addCol(bx+3,bz-3,1.2);
 // panneaux solaires : deux groupes de deux, côté opposé au vaisseau
 const back=toShip+Math.PI;
 [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([gx,k],i)=>{
  const off=new THREE.Vector3(k*2.8+gx*7,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),back+Math.PI/2);const fwd=new THREE.Vector3(Math.sin(back),0,Math.cos(back));
  const x=bx+off.x+fwd.x*14,z=bz+off.z+fwd.z*14,y=H(x,z);const pg=new THREE.Group();pg.position.set(x,y,z);pg.rotation.y=back;scene.add(pg);
  mesh(new THREE.CylinderGeometry(.12,.12,1.6),lam(0x3b2f7a),0,.8,0,pg);
  const panel=mesh(new THREE.BoxGeometry(2.6,.1,1.8),new THREE.MeshLambertMaterial({color:0x1d3f8f,emissive:0x0a1a40}),0,1.7,0,pg);panel.rotation.x=-.55;
  const grid=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.7,5,3),new THREE.MeshBasicMaterial({color:0x7fb2ff,wireframe:true,transparent:true,opacity:.5}));grid.rotation.x=-Math.PI/2;grid.position.y=.06;panel.add(grid);
  const dust=new THREE.Mesh(new THREE.BoxGeometry(2.64,.04,1.84),new THREE.MeshLambertMaterial({color:0xb5612f,transparent:true,opacity:.95}));dust.position.y=.08;panel.add(dust);
  addCol(x,z,.9);panels.push({x,z,y,dust,i});
 });
}
const cleanPanels=()=>SV.dust.filter(d=>d<.3).length;
const basePowered=()=>!IS_MOON&&cleanPanels()>=2;
const inDome=()=>!IS_MOON&&Math.hypot(me.p.x-base.p[0],me.p.z-base.p[1])<7.6;
function svPanelsDisplay(){panels.forEach(p=>{p.dust.material.opacity=SV.dust[p.i]*.95;p.dust.visible=SV.dust[p.i]>.02})}
// L'Élan souffle la poussière des panneaux proches, en confettis
const CONFETTI=[0xff6f9f,0xffc23d,0x38d9f5,0x52f06b,0xc77dff];
function svForce(pos){
 if(IS_MOON)return;let n=0;
 for(const p of panels){if(SV.dust[p.i]>.02&&Math.hypot(pos.x-p.x,pos.z-p.z)<8.5){SV.dust[p.i]=0;n++;for(const c of CONFETTI)burst(new THREE.Vector3(p.x,p.y+2,p.z),c,10,5)}}
 if(!n)return;svPanelsDisplay();SFX.star();save();
 const left=4-cleanPanels();
 if(!SV.panels){
  if(left>0)say(left>2?`Bravo ! Encore ${left} panneaux à nettoyer.`:left===2?'Super ! Encore deux panneaux.':'Plus qu’un panneau !');
  else{SV.panels=true;SV.o2=1;save();bigText('La base s’allume !');SFX.win();setTimeout(()=>openTech('solaire',()=>say('Maintenant, l’oxygénateur marche. Dehors, ta réserve d’oxygène baisse : reviens dans le dôme pour la remplir. Puis va chercher les cristaux !')),900)}
  setObjective();
 }else if(left===0)say('Les panneaux sont tout propres !');
}
function openTech(id,then){
 const T=TECH.find(x=>x.id===id);if(!T)return;const isNew=!SV.tech.includes(id);if(isNew){SV.tech.push(id);SAVE.stars+=3;save();updHUD()}
 const txt=T.s+(AGE()>=8?' '+T.m:'');
 const m=openModal(`<div class="card fact"><div class="ctop"><span class="tag">Carnet de survie · ${SV.tech.length}/${TECH.length}</span><button class="say" id="tSay">🔊</button></div>
  <div class="emo">${T.e}</div><h2>${T.t}</h2><p>${T.s}</p>${AGE()>=8?`<p class="more">${T.m}</p>`:''}
  <div class="btns"><button class="btn main" id="tOk">${isNew?'Compris ! +3 ⭐':'OK'}</button></div></div>`,'fact');
 speak(txt);m.querySelector('#tSay').onclick=()=>speak(txt);m.querySelector('#tOk').onclick=()=>{SFX.tap();closeModal();setObjective();then&&then()};
}
// Jauge d'oxygène
let svWarnT=0;
function updSurvival(dt,t){
 if(IS_MOON)return;
 // décor : lampes, ventilateur, voyant
 const on=basePowered();base.lamps.forEach(l=>l.material.color.setHex(on?0xfff1b8:0x444455));base.fan.rotation.y+=dt*(on?9:0);base.oxLight.material.color.setHex(on?0x52f06b:(Math.sin(t*4)>0?0xff6f61:0x552222));
 const hud=$('o2');
 if(!svOn()){hud.classList.add('hide');return}
 hud.classList.remove('hide');
 if(state==='play'&&!cut&&!boss.on&&!cine.on&&!fight.on){
  const near=Math.hypot(me.p.x-P.ship[0],me.p.z-P.ship[1])<10;
  if((inDome()&&on)||near){SV.o2=Math.min(1,SV.o2+dt/(inDome()?3:5));SV.warned=false}
  else SV.o2=Math.max(0,SV.o2-dt/O2_TIME[svMode()]);
  if(SV.o2<.5&&!SV.tech.includes('combinaison')&&!svWarnT){svWarnT=1;setTimeout(()=>{if(state==='play')openTech('combinaison')},300)}
  if(SV.o2<.25&&!SV.warned){SV.warned=true;SFX.no();say('Attention, ta réserve d’oxygène baisse ! Retourne au dôme de la base ou près du vaisseau pour la remplir.')}
  if(SV.o2<=0){SV.o2=.001;svRescue()}
 }
 const pct=Math.round(SV.o2*100);hud.querySelector('u').style.width=pct+'%';hud.classList.toggle('low',SV.o2<.25);
 if((t*4|0)%20===0)save();
}
function svRescue(){
 fadeTo(()=>{if(me.car)mount(false);me.p.set(base.p[0]+2,0,base.p[1]+2);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);SV.o2=1;SV.warned=false;save();
  for(const r of robots)if(r.state==='chase')r.state='back'},()=>say('Ouf ! Ta réserve d’oxygène était vide : Bip t’a ramené dans le dôme. Elle est de nouveau pleine !'));
}
if(!IS_MOON){
 ITEMS.push({pos:()=>new THREE.Vector3(base.oxPos[0],0,base.oxPos[1]),r:3,icon:'🫁',label:'Oxygène',cond:()=>!me.car,act:()=>{
  if(!basePowered()){say('L’oxygénateur n’a pas d’électricité : la poussière couvre les panneaux solaires. Nettoie-les avec ton Élan !');return}
  openTech('oxygene')}});
 ITEMS.push({pos:()=>{let b=panels[0],bd=1e9;for(const p of panels){const d=Math.hypot(me.p.x-p.x,me.p.z-p.z);if(d<bd){bd=d;b=p}}return new THREE.Vector3(b.x,0,b.z)},r:4,icon:'☀️',label:'Panneau',cond:()=>!me.car&&cleanPanels()<4,act:()=>say('Les panneaux sont couverts de poussière. Touche le bouton Élan tout près d’eux pour la souffler !')});
}
function svTarget(){
 if(IS_MOON)return null;
 if(!SV.panels){let b=null,bd=1e9;for(const p of panels){if(SV.dust[p.i]<.02)continue;const d=Math.hypot(me.p.x-p.x,me.p.z-p.z);if(d<bd){bd=d;b=p}}
  if(b)return[b.x,b.z,'Nettoie les panneaux solaires de la base avec ton Élan'];}
 if(svOn()&&SV.o2<.25)return[base.p[0],base.p[1],'Ton oxygène baisse : retourne au dôme de la base'];
 return null;
}
function techAlbumHTML(){return IS_MOON?'':`<h2 style="font-size:22px;margin-top:12px">Carnet de survie</h2><div class="album">${TECH.map(T=>SV.tech.includes(T.id)?`<div><em>${T.e}</em><b>${T.t}</b>${T.s}</div>`:`<div class="lock"><em>❔</em><b>Fiche cachée</b>Découvre-la à la base.</div>`).join('')}</div>`}
