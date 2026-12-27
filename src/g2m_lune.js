/* ================= LA LUNE : ANTENNE RADIO, ROCHERS FLOTTANTS, BASE DE GRISAILLE =================
   Sur Mars, ce fichier ne construit aucun décor : il fournit le sol (groundAt) et les cinématiques de voyage. */
const PLATS=[];// rochers flottants : {x,z,r,top}
// Le sol sous les pieds : le terrain, ou le dessus d'un rocher flottant quand on arrive par au-dessus
function groundAt(x,z,y){let g=H(x,z);for(const p of PLATS){if(p.top>g&&y>=p.top-.7&&Math.hypot(x-p.x,z-p.z)<p.r+.55)g=p.top}return g}
const moon={};
const radioNeed=()=>AGE()<=5?2:3;
function moonCrystalPos(cr){
 cr[1].g.position.set(moon.drop.x,moon.drop.y,moon.drop.z);
 cr[2].g.position.set(moon.spire.x,moon.spire.top+1.7,moon.spire.z);
}
if(IS_MOON){
 /* --- Antenne radio --- */
 const RY=H(...P.radio);const rg=new THREE.Group();rg.position.set(P.radio[0],RY,P.radio[1]);scene.add(rg);
 mesh(new THREE.BoxGeometry(3,1,3),lam(0x5b4a8f),0,.5,0,rg);
 mesh(new THREE.CylinderGeometry(.18,.3,11,8),lam(0xbfc6d6),0,6,0,rg);
 for(let i=0;i<4;i++){const a=i*Math.PI/2;const st=mesh(new THREE.CylinderGeometry(.06,.06,7.2),lam(0x8f86b3),Math.sin(a)*1.1,3.6,Math.cos(a)*1.1,rg);st.rotation.set(Math.cos(a)*.16,0,-Math.sin(a)*.16)}
 const dish=mesh(new THREE.SphereGeometry(1.8,20,10,0,Math.PI*2,0,Math.PI/2.6),new THREE.MeshLambertMaterial({color:0xf5efe3,side:THREE.DoubleSide}),0,11.2,0,rg);dish.rotation.x=Math.PI*.75;moon.dish=dish;
 moon.lights=[0,1,2].map(i=>{const l=new THREE.Mesh(new THREE.SphereGeometry(.42,12,8),new THREE.MeshBasicMaterial({color:0x444455}));l.position.set(.45,3+i*2.6,0);rg.add(l);return l});
 const con=new THREE.Group();con.position.set(3.4,0,1.2);rg.add(con);mesh(new THREE.BoxGeometry(1.2,1.3,.9),lam(0x3b2f7a),0,.65,0,con);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(.95,.55),new THREE.MeshBasicMaterial({color:0x38d9f5}));scr.position.set(0,1.25,.46);scr.rotation.x=-.5;con.add(scr);moon.scr=scr;
 moon.console=[P.radio[0]+3.4,P.radio[1]+2.6];addCol(P.radio[0],P.radio[1],1.9);addCol(P.radio[0]+3.4,P.radio[1]+1.2,.8);
 moon.drop=new THREE.Vector3(P.radio[0]-3,RY+1.6,P.radio[1]+2);
 /* --- Cratère aux rochers flottants --- */
 const cx=P.plat[0],cz=P.plat[1],GY=H(cx,cz);const top=GY+(AGE()<=6?11:14);
 const spire=mesh(new THREE.CylinderGeometry(2,2.8,top-GY+1,9),lam(0x6e6f78,{flatShading:true}),cx,(top+GY-1)/2,cz,scene);
 moon.spire={x:cx,z:cz,top,r:2.4};PLATS.push({x:cx,z:cz,r:2.3,top});
 const n=AGE()<=6?6:5,rockM=lam(0x8e8f96,{flatShading:true}),glowRing=glowM(0x9ff3ff,.45);moon.plats=[];
 for(let i=0;i<n;i++){const a=-1+i*.95,rad=8.5-i*.4;const x=cx+Math.sin(a)*rad,z=cz+Math.cos(a)*rad;const t=GY+2.1+(top-GY-2.1)*i/n;
  const g=new THREE.Group();g.position.set(x,t,z);scene.add(g);const rk=mesh(new THREE.DodecahedronGeometry(3,0),rockM,0,-1.1,0,g);rk.scale.set(1,.42,1);rk.rotation.y=i;
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.6,.08,6,24),glowRing);ring.rotation.x=Math.PI/2;ring.position.y=-1.5;g.add(ring);
  PLATS.push({x,z,r:2.8,top:t});moon.plats.push(g)}
 /* --- Base du Capitaine Grisaille, protégée par un bouclier --- */
 const bx=P.boss[0]-14,bz=P.boss[1]-10,BY=H(bx,bz);const bg=new THREE.Group();bg.position.set(bx,BY,bz);scene.add(bg);
 mesh(new THREE.SphereGeometry(6.5,24,12,0,Math.PI*2,0,Math.PI/2),lam(0x7b4bb3),0,0,0,bg);
 mesh(new THREE.TorusGeometry(6.5,.3,8,32),lam(0xffc23d),0,.3,0,bg).rotation.x=Math.PI/2;
 mesh(new THREE.CylinderGeometry(.1,.1,4),lam(0x26214d),0,8,0,bg);mesh(new THREE.SphereGeometry(.4,10,8),glowM(0xff6f61),0,10.2,0,bg);
 const door=mesh(new THREE.BoxGeometry(2.6,3.4,.6),lam(0x26214d),0,1.7,6.2,bg);
 const field=new THREE.Mesh(new THREE.SphereGeometry(10,32,20),new THREE.MeshBasicMaterial({color:0xb48cff,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
 field.position.set(bx,BY+1,bz);scene.add(field);moon.field=field;moon.fieldCol=addCol(bx,bz,10.2);addCol(bx,bz,6.6);
 moon.base=[bx,bz+12];
 /* --- Empreintes qui restent (pas de vent sur la Lune) --- */
 const fpM=new THREE.MeshBasicMaterial({color:0x3c3d44,transparent:true,opacity:.55,depthWrite:false});
 const fp=new THREE.InstancedMesh(new THREE.CircleGeometry(.14,10),fpM,500);fp.count=0;fp.frustumCulled=false;scene.add(fp);moon.fp=fp;moon.fpN=0;moon.fpLast=null;moon.fpSide=1;
}
const _fm=new THREE.Matrix4(),_fq=new THREE.Quaternion(),_fs=new THREE.Vector3(1,1.6,1),_fe=new THREE.Euler();
function updMoon(dt,t){
 if(!IS_MOON)return;
 // bouclier : éteint avec les trois cristaux
 const all=WS.crys.every(Boolean);moon.fieldCol.off=all;moon.field.visible=!all||moon.field.material.opacity>.01;
 moon.field.material.opacity=all?Math.max(0,moon.field.material.opacity-dt*.3):.18+Math.sin(t*3)*.05;moon.field.rotation.y+=dt*.3;
 // antenne : une lumière par message lu
 moon.lights.forEach((l,i)=>l.material.color.setHex(i<WS.radio?0x52f06b:(i<radioNeed()?0x444455:0x222228)));
 moon.dish.rotation.z=Math.sin(t*.5)*.4;moon.scr.material.color.setHex(WS.radio>=radioNeed()?0x52f06b:(Math.sin(t*4)>0?0x38d9f5:0x1a6f8a));
 crystals[1].g.visible=!WS.crys[1]&&WS.radio>=radioNeed();
 moon.plats.forEach((g,i)=>{g.children[1].scale.setScalar(1+Math.sin(t*3+i)*.08)});
 if(state!=='play')return;
 // cristaux : près de l'antenne (après la réparation) et en haut de l'aiguille
 if(!WS.crys[1]&&WS.radio>=radioNeed()&&Math.hypot(me.p.x-moon.drop.x,me.p.z-moon.drop.z)<2.4)getCrystal(1);
 if(!WS.crys[2]&&me.p.y>moon.spire.top-.6&&Math.hypot(me.p.x-moon.spire.x,me.p.z-moon.spire.z)<2.2)getCrystal(2);
 if(cage.open&&!WS.crys[0]&&Math.hypot(me.p.x-P.camp[0],me.p.z-P.camp[1])<3.2)getCrystal(0);
 // l'aiguille de roche est un obstacle tant qu'on n'est pas dessus
 const sp2=moon.spire,dx=me.p.x-sp2.x,dz=me.p.z-sp2.z,d=Math.hypot(dx,dz);if(me.p.y<sp2.top-.6&&d<sp2.r+.45&&d>.01){me.p.x=sp2.x+dx/d*(sp2.r+.45);me.p.z=sp2.z+dz/d*(sp2.r+.45)}
 // empreintes
 if(!me.car&&me.ground&&Math.abs(me.p.y-H(me.p.x,me.p.z))<.15){
  if(!moon.fpLast)moon.fpLast=me.p.clone();
  if(Math.hypot(me.p.x-moon.fpLast.x,me.p.z-moon.fpLast.z)>.75){moon.fpLast.copy(me.p);moon.fpSide*=-1;
   const ox=Math.cos(me.yaw)*.17*moon.fpSide,oz=-Math.sin(me.yaw)*.17*moon.fpSide;const x=me.p.x+ox,z=me.p.z+oz;
   _fq.setFromEuler(_fe.set(-Math.PI/2,me.yaw,0,'YXZ'));_fm.compose(new THREE.Vector3(x,H(x,z)+.04,z),_fq,_fs);
   moon.fp.setMatrixAt(moon.fpN%500,_fm);moon.fpN++;moon.fp.count=Math.min(500,moon.fpN);moon.fp.instanceMatrix.needsUpdate=true}}
}
if(IS_MOON){
 ITEMS.push(
  {pos:()=>new THREE.Vector3(moon.console[0],0,moon.console[1]),r:3.6,icon:'📻',label:'Radio',cond:()=>!WS.crys[1]&&WS.radio<radioNeed(),act:()=>openRadio(radioNeed()-WS.radio)},
  {pos:()=>new THREE.Vector3(moon.base[0],0,moon.base[1]),r:5,icon:'🛡️',label:'Base',cond:()=>!WS.boss&&!boss.on,act:()=>{
   const n=WS.crys.filter(Boolean).length;
   if(n<3){say(`Un bouclier protège la base du Capitaine Grisaille. Il marche avec trois cristaux de lune : il en reste ${3-n} à trouver !`);return}
   startBoss()}}
 );
}
function moonTarget(){
 if(boss.on)return[boss.p.x,boss.p.z,'Casse le bouclier du Capitaine Grisaille'];
 if(!WS.crys[0]){if(WS.camp)return[P.camp[0],P.camp[1],'Ouvre le cadenas de la cage avec le mot magique'];
  const left=robots.filter(r=>r.camp&&r.alive&&r.state!=='poof');let near=null,nd=1e9;for(const r of left){const d=Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z);if(d<nd){nd=d;near=r}}
  if(near&&Math.hypot(me.p.x-P.camp[0],me.p.z-P.camp[1])<45)return[near.p.x,near.p.z,left.length>1?`Libère le camp : encore ${left.length} Rebondobots`:'Plus qu’un Rebondobot ! Suis le rayon de lumière'];
  return[P.camp[0],P.camp[1],'Libère le camp des Rebondobots avec ton épée et ton Élan']}
 if(!WS.crys[1])return WS.radio<radioNeed()?[moon.console[0],moon.console[1],'Répare l’antenne : lis les messages radio de Bip']:[moon.drop.x,moon.drop.z,'Prends le cristal près de l’antenne'];
 if(!WS.crys[2])return[P.plat[0],P.plat[1],'Saute de rocher en rocher jusqu’au cristal, en haut de l’aiguille'];
 if(!WS.boss)return[moon.base[0],moon.base[1],'Le bouclier est éteint : va à la base du Capitaine Grisaille'];
 for(const b of beacons)if(!WS.facts.includes(b.i))return[b.g.position.x,b.g.position.z,`La Lune est libre ! Trouve les balises bleues (${WS.facts.length}/${WFACTS.length})`];
 return[P.ship[0],P.ship[1],'La Lune est libre ! Monte dans la Comète pour voir ta galaxie'];
}

/* ---------- Messages radio : lire une consigne et choisir la bonne réponse ---------- */
function rLv(){if(!SAVE.r||typeof SAVE.r!=='object')SAVE.r={lv:-1,ok:{},err:{}};if(SAVE.r.lv<0)SAVE.r.lv=RADIO_START[AGE()]??1;return SAVE.r.lv}
const rRecent=[];
function rNext(){const L=RADIO_LV[rLv()];const c=L.items.filter(it=>!rRecent.includes(it.txt));const weak=c.filter(it=>(SAVE.r.err[it.txt]||0)>(SAVE.r.ok[it.txt]||0));const fresh=c.filter(it=>!SAVE.r.ok[it.txt]);
 const it=(weak.length&&Math.random()<.4)?pick(weak):fresh.length?pick(fresh):pick(c.length?c:L.items);rRecent.push(it.txt);if(rRecent.length>5)rRecent.shift();return it}
function rResult(it,first){const k=it.txt;if(first)SAVE.r.ok[k]=(SAVE.r.ok[k]||0)+1;else SAVE.r.err[k]=(SAVE.r.err[k]||0)+1;
 const L=RADIO_LV[rLv()];const got=L.items.filter(x=>SAVE.r.ok[x.txt]).length;
 if(got>=Math.ceil(L.items.length*.8)&&SAVE.r.lv<RADIO_LV.length-1){SAVE.r.lv++;setTimeout(()=>toast('🎉 Nouveau niveau de lecture : '+RADIO_LV[SAVE.r.lv].name),900)}save()}
function openRadio(count,done){
 let n=0,perfect=true;
 const one=()=>{
  const lv=rLv(),L=RADIO_LV[lv],it=rNext();const order=shuffle(it.opts.map((o,i)=>i));let first=true,errs=0;
  const m=openModal(`<div class="card radio"><div class="ctop"><span class="tag">Message radio · ${L.name}</span><button class="say" id="rSay" aria-label="Écouter">🔊</button></div>
   <p class="instr">${AGE()<=6?'Lis le message de Bip, puis touche la bonne image.':'Lis le message, puis choisis la bonne réponse.'}</p>
   <div class="rmsg">📻 <span>${esc(it.txt)}</span></div>
   <button class="btn main" id="rRead" disabled>📖 J’ai lu le message</button>
   <div class="ropts hide${L.text?' txt':''}">${order.map(i=>`<button class="ropt" data-i="${i}">${esc(it.opts[i])}</button>`).join('')}</div>
   <div class="prog">${Array.from({length:count},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div></div>`,'radio');
  speak(AGE()<=6?'Lis le message, puis touche la bonne image.':'Lis le message.');
  m.querySelector('#rSay').onclick=()=>{SFX.tap();speak(it.txt)};
  // On lit d'abord : les réponses n'apparaissent qu'après un temps de lecture, puis sur « J'ai lu ».
  const rb=m.querySelector('#rRead');setTimeout(()=>{if(rb.isConnected)rb.disabled=false},Math.min(6000,1200+it.txt.length*45));
  rb.onclick=()=>{SFX.tap();rb.classList.add('hide');m.querySelector('.ropts').classList.remove('hide')};
  let lockT=0;
  m.querySelector('.ropts').onclick=e=>{const b=e.target.closest('.ropt');if(!b||b.disabled||performance.now()<lockT)return;const i=+b.dataset.i;
   if(i===it.a){b.classList.add('yes');SFX.ok();m.querySelectorAll('.ropt').forEach(x=>x.disabled=true);rResult(it,first);if(!first)perfect=false;n++;WS.radio=Math.min(radioNeed(),WS.radio+1);save();
    speak(first?['Message reçu !','Bien lu !','Bravo !'][Math.floor(Math.random()*3)]:'Oui, c’est ça !');
    setTimeout(()=>{if(n<count)one();else{closeModal();radioDone();done&&done();setTimeout(()=>grantPower(perfect?40:20),600)}},1300)}
   else{b.classList.add('no');b.disabled=true;SFX.no();errs++;if(first){first=false}
    lockT=performance.now()+2500;const ro=m.querySelector('.ropts');ro.classList.add('rest');setTimeout(()=>ro.isConnected&&ro.classList.remove('rest'),2500);
    if(errs===1)speak('Relis bien le message.');
    if(errs>=2){speak(it.txt);m.querySelectorAll('.ropt').forEach(x=>{if(+x.dataset.i===it.a)x.classList.add('glow')})}}};
 };
 one();
}
function radioDone(){if(WS.radio<radioNeed())return;SFX.open();burst(moon.drop,0x9ff3ff,30,6);say('L’antenne marche ! Le message de la base est clair : un cristal de lune est caché près de l’antenne. Prends-le !');setObjective()}

/* ---------- Cinématiques : décollage et atterrissage de la Comète ---------- */
const cine={on:false,t:0,kind:'',done:null,y0:0};
const flame=new THREE.Mesh(new THREE.ConeGeometry(2.3,8,16,1,true),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));
flame.rotation.x=Math.PI;flame.position.y=-2;flame.visible=false;shipG.add(flame);
function startCine(kind,done){
 cine.on=true;cine.t=0;cine.kind=kind;cine.done=done;cine.y0=H(...P.ship);cut=true;document.body.classList.add('cine');flame.visible=true;
 if(kind==='land')shipG.position.y=cine.y0+70;SFX.rumble&&SFX.rumble(1);
}
function updCine(dt){
 cine.t+=dt;const t=cine.t;hero.g.visible=false;bip.visible=false;
 flame.scale.set(1+Math.sin(t*40)*.08,1+Math.sin(t*33)*.15,1+Math.sin(t*40)*.08);
 const sx=P.ship[0],sz=P.ship[1];let end=false;
 if(cine.kind==='takeoff'){const k=Math.max(0,t-.6);shipG.position.y=cine.y0+k*k*5;if(t<1.4&&Math.random()<.5)burst(new THREE.Vector3(sx+(Math.random()-.5)*8,cine.y0+.5,sz+(Math.random()-.5)*8),IS_MOON?0xb9bac0:IS_SAT?0xe3f3ff:0xe08a57,6,4);end=t>4.2}
 else{const k=Math.min(1,t/4.2),e=1-Math.pow(1-k,3);shipG.position.y=cine.y0+70*(1-e);if(k>.85&&Math.random()<.5)burst(new THREE.Vector3(sx+(Math.random()-.5)*8,cine.y0+.5,sz+(Math.random()-.5)*8),IS_MOON?0xb9bac0:IS_SAT?0xe3f3ff:0xe08a57,6,4);end=t>4.8}
 const look=new THREE.Vector3(sx,shipG.position.y+8,sz);camera.position.set(sx+26+Math.sin(t*.2)*3,cine.y0+9+(cine.kind==='takeoff'?Math.min(30,t*6):0),sz+24);
 camera.position.x+=(Math.random()-.5)*.25;camera.lookAt(look);
 if(end){cine.on=false;flame.visible=false;shipG.position.y=cine.y0;document.body.classList.remove('cine');cut=false;hero.g.visible=true;bip.visible=true;SFX.rumble&&SFX.rumble(0);const d=cine.done;cine.done=null;d&&d()}
}
function travel(to){
 closeModal();state='play';if(me.car)mount(false);
 say(LIEUX_DEF[to]?LIEUX_DEF[to].cap:to==='lune'?'Cap sur la Lune ! Attache bien ta ceinture.':to==='saturne'?'Cap sur Saturne ! C’est très loin : la Comète va faire le plus long voyage de sa vie !':to==='terre'?'Cap sur la Terre ! On rentre à la maison.':'On rentre sur Mars !');
 setTimeout(()=>askQ({title:'🚀 Compte à rebours : réponds pour décoller !',done:first=>{SAVE.stars+=first?3:1;save();
  startCine('takeoff',()=>{SAVE.world=to;SAVE.justTraveled=true;save();fadeTo(()=>{try{location.reload()}catch(e){}})})}}),600);
}
