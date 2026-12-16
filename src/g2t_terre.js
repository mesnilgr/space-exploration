/* ================= LA TERRE : NOTRE MAISON =================
   Mission principale (3 cristaux de la Terre, puis le Capitaine Grisaille en vacances) :
   1. le camp des Ronchonbots dans la forêt et son cadenas magique (système commun) ;
   2. la plage à nettoyer : ramasser 9 déchets et les trier dans la bonne poubelle (jaune, verte, marron) ;
   3. le jardin des abeilles : planter 5 fleurs pour que les abeilles reviennent butiner.
   Missions bonus : les bébés tortues à guider jusqu’à la mer, les arbres à planter sur la colline, les balises de faits.
   Les poubelles suivent le tri français le plus courant : jaune = emballages et papiers, vert = verre, marron = restes de repas. */
const earth={carry:null,bees:[],turtles:[],trash:[],beds:[],saplings:[],bins:[]};
const BINS=[{id:'jaune',n:'jaune',c:0xffd23d,what:'les emballages et les papiers'},{id:'vert',n:'verte',c:0x3fae4a,what:'le verre'},{id:'marron',n:'marron',c:0x8a5a32,what:'les restes de repas, pour le compost'}];
const TRASH=[
 {n:'la bouteille en plastique',e:'🧴',bin:'jaune',f:'Une bouteille en plastique jetée dans la nature peut mettre des centaines d’années à disparaître. Recyclée, elle devient de nouveaux objets !'},
 {n:'la canette',e:'🥫',bin:'jaune',f:'Une canette en métal recyclée peut redevenir une nouvelle canette.'},
 {n:'la brique de jus',e:'🧃',bin:'jaune',f:'Les briques en carton se recyclent pour fabriquer du nouveau carton.'},
 {n:'le journal',e:'📰',bin:'jaune',f:'Le vieux papier se recycle pour fabriquer du nouveau papier.'},
 {n:'le bocal en verre',e:'🫙',bin:'vert',f:'Le verre se recycle encore et encore, sans s’abîmer : un bocal peut redevenir un bocal.'},
 {n:'la bouteille en verre',e:'🍾',bin:'vert',f:'Le verre recyclé est fondu dans un grand four, puis on refait des bouteilles.'},
 {n:'le trognon de pomme',e:'🍎',bin:'marron',f:'Les restes de fruits deviennent du compost : un engrais naturel pour les plantes.'},
 {n:'la peau de banane',e:'🍌',bin:'marron',f:'Dans le compost, des petits vers de terre et des microbes transforment les restes en terre riche.'},
 {n:'les épluchures',e:'🥕',bin:'marron',f:'Avec le compost, on nourrit le jardin sans produits chimiques.'}
];
const FLOWER_C=[0xff6f9f,0xffd23d,0xc77dff,0xff8a3d,0x7fe3ff];
const emojiTex={};
function emojiSprite(e,size=1.4){
 if(!emojiTex[e]){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='100px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,72);emojiTex[e]=new THREE.CanvasTexture(c)}
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:emojiTex[e],depthTest:true}));s.scale.set(size,size,size);return s;
}
/* ---------- Déguisement gagné sur la Terre (masque et tuba) : existe dans tous les mondes pour la garde-robe ---------- */
{COSTUMES.push({id:'tuba',slot:'face',n:'Masque et tuba',e:'🤿'});
 const g=new THREE.Group();const blue=lam(0x38d9f5);
 mesh(new THREE.BoxGeometry(.5,.2,.08),new THREE.MeshLambertMaterial({color:0xbff7ff,transparent:true,opacity:.7}),0,.06,.3,g);mesh(new THREE.BoxGeometry(.54,.06,.06),blue,0,.06,.32,g);
 const t=mesh(new THREE.CylinderGeometry(.04,.04,.6),lam(0xffd23d),.26,.3,.1,g);t.rotation.z=-.15;hero.head.add(g);cosParts.tuba=g;g.visible=Q.cos.face==='tuba';}

function earthCrystalPos(cr){
 cr[1].g.position.set(P.beach[0]-4,H(P.beach[0]-4,P.beach[1]-9)+2.6,P.beach[1]-9);
 cr[2].g.position.set(P.garden[0],H(...P.garden)+5.4,P.garden[1]);
}
if(IS_EARTH){
 /* --- La mer --- */
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800),new THREE.MeshLambertMaterial({color:0x3f9fe6,transparent:true,opacity:.86}));w.rotation.x=-Math.PI/2;w.position.y=WATER;scene.add(w);earth.water=w;
  // vagues : des bandes d’écume qui vont et viennent sur la plage
  earth.foam=[];for(let i=0;i<3;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(14,600),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}));f.rotation.x=-Math.PI/2;f.position.set(150,WATER+.05,0);scene.add(f);earth.foam.push(f)}}
 /* --- Arbres, fleurs et phare --- */
 {const trunkG=new THREE.CylinderGeometry(.35,.5,3,7),leafG=new THREE.IcosahedronGeometry(2.2,0),pineG=new THREE.ConeGeometry(2,5.2,8);
  const T=170,trunks=new THREE.InstancedMesh(trunkG,lam(0x7a4e2c),T),leaves=new THREE.InstancedMesh(leafG,lam(0x3f9a3c,{flatShading:true}),T),pines=new THREE.InstancedMesh(pineG,lam(0x2f7a3a,{flatShading:true}),T);
  for(const im of[trunks,leaves,pines]){im.castShadow=true;im.receiveShadow=true}
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),sc=new THREE.Vector3(),v=new THREE.Vector3();let n=0,nl=0,np=0;
  const free=(x,z)=>{for(const[fx,fz,r]of FLAT)if(Math.hypot(x-fx,z-fz)<r+5)return false;for(const b of BEACON_POS)if(Math.hypot(x-b[0],z-b[1])<5)return false;
   if(Math.hypot(x-P.beach[0],z-P.beach[1])<40||Math.hypot(x-P.nest[0],z-P.nest[1])<14)return false;return H(x,z)>WATER+2.8};
  let guard=0;while(n<T&&guard++<6000){const forest=rnd()<.55;let x,z;if(forest){x=P.camp[0]+(rnd()-.5)*110;z=P.camp[1]+(rnd()-.5)*90}else{x=(rnd()-.5)*360;z=(rnd()-.5)*360}
   if(Math.hypot(x,z)>190||!free(x,z))continue;const s=.8+rnd()*.7,y=H(x,z);
   q.identity();sc.set(s,s,s);v.set(x,y+1.5*s,z);m4.compose(v,q,sc);trunks.setMatrixAt(n,m4);
   if(rnd()<.45){v.set(x,y+(3+2.4)*s,z);m4.compose(v,q,sc);pines.setMatrixAt(np++,m4)}else{v.set(x,y+(3+1.4)*s,z);sc.set(s,s*.9,s);m4.compose(v,q,sc);leaves.setMatrixAt(nl++,m4)}
   addCol(x,z,.55*s);n++}
  trunks.count=n;leaves.count=nl;pines.count=np;scene.add(trunks,leaves,pines);
  // fleurs sauvages dans les prés (décor)
  const fg=new THREE.SphereGeometry(.16,6,4),fl=new THREE.InstancedMesh(fg,new THREE.MeshLambertMaterial(),500);const col=new THREE.Color();let k=0;
  while(k<500){const x=(rnd()-.5)*320,z=(rnd()-.5)*320;if(Math.hypot(x,z)>170||H(x,z)<WATER+3)continue;v.set(x,H(x,z)+.18,z);sc.set(1,1,1);m4.compose(v,q,sc);fl.setMatrixAt(k,m4);fl.setColorAt(k,col.setHex(FLOWER_C[k%5]));k++}
  scene.add(fl);
  // un phare rayé au bout de la plage : un repère qu’on voit de loin
  const lh=new THREE.Group();const lx=126,lz=96;lh.position.set(lx,H(lx,lz),lz);scene.add(lh);
  for(let i=0;i<5;i++)mesh(new THREE.CylinderGeometry(1.5-i*.12,1.62-i*.12,2.4,14),lam(i%2?0xffffff:0xe23b4e),0,1.2+i*2.4,0,lh);
  mesh(new THREE.CylinderGeometry(1.1,1.1,1.6,10),new THREE.MeshLambertMaterial({color:0xfff3b0,emissive:0xffd23d}),0,13,0,lh);mesh(new THREE.ConeGeometry(1.4,1.4,10),lam(0xe23b4e),0,14.5,0,lh);addCol(lx,lz,1.8);
 }
 /* --- La plage : déchets et poubelles --- */
 {const bx=P.beach[0],bz=P.beach[1];
  BINS.forEach((b,i)=>{const x=bx-8,z=bz-5+i*5;const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=Math.PI/2;scene.add(g);
   mesh(new THREE.BoxGeometry(2,2.4,1.6),lam(b.c),0,1.2,0,g);mesh(new THREE.BoxGeometry(2.2,.3,1.8),lam(0x3b2f7a),0,2.5,0,g);
   const sp=emojiSprite(b.id==='jaune'?'♻️':b.id==='vert'?'🍾':'🍂',1.3);sp.position.set(0,3.6,0);g.add(sp);addCol(x,z,1.2);earth.bins.push({...b,x,z,g})});
  // les déchets éparpillés sur le sable (le sel du hasard est fixe : toujours les mêmes places)
  const SPOTS=[[118,-30],[127,-14],[122,22],[128,40],[114,58],[126,-40],[124,72],[112,-52],[129,8]];
  TRASH.forEach((t,i)=>{const[x,z]=SPOTS[i];const g=new THREE.Group();g.position.set(x,Math.max(H(x,z),WATER+.1),z);scene.add(g);
   mesh(new THREE.BoxGeometry(.6,.4,.6),lam(t.bin==='vert'?0x6fcf7a:t.bin==='marron'?0xa8743c:0xbfc6d6),0,.2,0,g);const sp=emojiSprite(t.e,1.5);sp.position.y=1.4;g.add(sp);
   const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.15,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
   earth.trash.push({i,...t,x,z,g,sp})});
  // socle du cristal : un château de sable !
  const cx=bx-4,cz=bz-9,cy=H(cx,cz);const cs=new THREE.Group();cs.position.set(cx,cy,cz);scene.add(cs);const sand=lam(0xe8cf8a);
  mesh(new THREE.CylinderGeometry(1.8,2,1.2,8),sand,0,.6,0,cs);for(const a of[0,1,2,3]){const t=mesh(new THREE.CylinderGeometry(.45,.5,1.6,8),sand,Math.cos(a*Math.PI/2)*1.6,1.6,Math.sin(a*Math.PI/2)*1.6,cs);mesh(new THREE.ConeGeometry(.55,.6,8),sand,0,1.1,0,t)}
 }
 /* --- Le jardin des abeilles --- */
 {const gx=P.garden[0],gz=P.garden[1],gy=H(gx,gz);
  const hive=new THREE.Group();hive.position.set(gx,gy,gz);scene.add(hive);
  mesh(new THREE.CylinderGeometry(.25,.25,2.2),lam(0x7a4e2c),0,1.1,0,hive);
  for(let i=0;i<4;i++)mesh(new THREE.CylinderGeometry(1.3-i*.18,1.35-i*.18,.62,14),lam(i%2?0xffc23d:0xf0a020),0,2.5+i*.6,0,hive);
  mesh(new THREE.CircleGeometry(.3,12),lam(0x3b2f7a),0,2.6,1.32,hive);addCol(gx,gz,1.4);earth.hive=hive;
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3,x=gx+Math.cos(a)*8,z=gz+Math.sin(a)*8;const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);
   mesh(new THREE.CylinderGeometry(1.4,1.5,.3,14),lam(0x6b4423),0,.15,0,g);
   const fl=new THREE.Group();fl.position.y=.3;g.add(fl);mesh(new THREE.CylinderGeometry(.06,.08,1.6),lam(0x3f9a3c),0,.8,0,fl);
   for(let p=0;p<6;p++){const pa=p/6*Math.PI*2;mesh(new THREE.SphereGeometry(.32,8,6),lam(FLOWER_C[i]),Math.cos(pa)*.42,1.7,Math.sin(pa)*.42,fl)}mesh(new THREE.SphereGeometry(.26,8,6),lam(0xffd23d),0,1.72,0,fl);
   fl.scale.setScalar(.01);fl.visible=false;earth.beds.push({i,x,z,g,fl,grow:0})}
  // les abeilles (elles reviennent quand les 5 fleurs sont plantées)
  const bg=new THREE.SphereGeometry(.18,8,6);for(let i=0;i<14;i++){const b=new THREE.Mesh(bg,lam(0xffd23d));const st=new THREE.Mesh(new THREE.BoxGeometry(.38,.06,.2),lam(0x26214d));b.add(st);b.visible=false;scene.add(b);earth.bees.push({m:b,ph:i*.7,r:3+rnd()*7})}
 }
 /* --- Les bébés tortues --- */
 {const nx=P.nest[0],nz=P.nest[1];const nest=mesh(new THREE.CylinderGeometry(2.2,2.6,.3,16),lam(0xd9c28a),nx,H(nx,nz)+.1,nz,scene);
  for(let i=0;i<4;i++){const g=new THREE.Group();scene.add(g);const shell=mesh(new THREE.SphereGeometry(.42,12,8,0,Math.PI*2,0,Math.PI/2),lam(0x3f8a5a),0,.1,0,g);shell.scale.set(1,.7,1.2);
   mesh(new THREE.SphereGeometry(.17,8,6),lam(0x8fd18a),0,.18,.55,g);for(const s of[-1,1])for(const f of[-1,1])mesh(new THREE.BoxGeometry(.3,.06,.14),lam(0x8fd18a),s*.42,.06,f*.32,g);
   const p=new THREE.Vector3(nx+Math.cos(i*1.6)*1.2,0,nz+Math.sin(i*1.6)*1.2);earth.turtles.push({i,g,p,home:p.clone(),swim:0})}}
 /* --- La colline aux arbres --- */
 {const hx=P.hill[0],hz=P.hill[1];for(let i=0;i<4;i++){const a=i/4*Math.PI*2,x=hx+Math.cos(a)*6,z=hz+Math.sin(a)*6;const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);
   mesh(new THREE.CylinderGeometry(.9,1,.25,12),lam(0x6b4423),0,.12,0,g);const sap=mesh(new THREE.ConeGeometry(.3,.8,6),lam(0x6fcf7a),0,.6,0,g);
   const tree=new THREE.Group();g.add(tree);mesh(new THREE.CylinderGeometry(.35,.5,3),lam(0x7a4e2c),0,1.5,0,tree);mesh(new THREE.IcosahedronGeometry(2.3,0),lam(0x4fae4a,{flatShading:true}),0,4.4,0,tree);tree.scale.setScalar(.01);tree.visible=false;
   earth.saplings.push({i,x,z,g,sap,tree,grow:0})}}
}
/* ---------- État des missions ---------- */
const beachN=()=>WS.beach?WS.beach.length:0;
const gardenN=()=>WS.garden?WS.garden.length:0;
const turtleN=()=>(WS.turtles||[]).filter(v=>v===2).length;
const treeN=()=>(WS.trees||[]).length;
function earthShow(){
 if(!IS_EARTH)return;
 for(const t of earth.trash)t.g.visible=!WS.beach.includes(t.i)&&!(earth.carry&&earth.carry.i===t.i);
 for(const b of earth.beds){const on=WS.garden.includes(b.i);b.fl.visible=on;if(on){b.fl.scale.setScalar(1);b.grow=1}}
 for(const s of earth.saplings){const on=WS.trees.includes(s.i);s.tree.visible=on;s.sap.visible=!on;if(on){s.tree.scale.setScalar(1);s.grow=1}}
 for(const t of earth.turtles){const st=WS.turtles[t.i]||0;t.g.visible=st!==2;if(st!==2)t.p.copy(t.home)}
 const back=gardenN()>=5;earth.bees.forEach(b=>b.m.visible=back);
}
/* ---------- Plage : ramasser et trier ---------- */
function pickTrash(t){
 if(earth.carry)return;earth.carry=t;t.g.visible=false;SFX.tap();
 const sp=emojiSprite(t.e,1.3);scene.add(sp);earth.carrySp=sp;
 say(`Tu as ramassé ${t.n}. Dans quelle poubelle va-t-elle ? La jaune, la verte ou la marron ?`);setObjective();
}
function throwTrash(bin){
 const t=earth.carry;if(!t)return;
 if(t.bin!==bin.id){SFX.no();const ok=BINS.find(b=>b.id===t.bin);floatText('Oups !',new THREE.Vector3(bin.x,H(bin.x,bin.z)+4,bin.z),'#ff6f61');
  say(`Pas dans la poubelle ${bin.n} ! Réfléchis : ${t.n}, c’est du verre, un emballage, ou un reste de repas ?`);return}
 earth.carry=null;scene.remove(earth.carrySp);earth.carrySp=null;WS.beach.push(t.i);SAVE.stars+=2;save();updHUD();SFX.ok();
 burst(new THREE.Vector3(bin.x,H(bin.x,bin.z)+3,bin.z),bin.c,26,5);floatText('Bien trié !',new THREE.Vector3(bin.x,H(bin.x,bin.z)+4,bin.z),'#52f06b');
 const n=beachN();toast(`♻️ Plage : ${n}/9`);
 const next=()=>{if(n>=9){bigText('Plage propre !');SFX.win();say('Bravo ! La plage est toute propre ! Regarde : un cristal brille sur le château de sable.');setObjective()}else setObjective()};
 if(n%3===0)askQ({title:'♻️ Bravo pour le tri ! Une question de Bip',done:first=>{SAVE.stars+=first?2:1;save();updHUD();say(t.f);next()}});
 else{say(`Bravo ! ${t.f}`);next()}
}
/* ---------- Jardin : planter les fleurs ---------- */
function plantFlower(b){
 askQ({title:'🌸 Plante une fleur : réponds pour qu’elle pousse !',done:first=>{WS.garden.push(b.i);SAVE.stars+=first?3:1;save();updHUD();
  b.fl.visible=true;b.grow=.01;SFX.unlock();burst(new THREE.Vector3(b.x,H(b.x,b.z)+1.5,b.z),FLOWER_C[b.i],30,5);
  const n=gardenN();toast(`🌸 Fleurs : ${n}/5`);
  if(n>=5){setTimeout(()=>{bigText('Les abeilles reviennent !');SFX.win();earth.bees.forEach((x,k)=>{x.m.visible=true;x.m.position.set(P.garden[0]+60,30+k,P.garden[1]-40);x.arrive=1});
   say('Bzzz ! Les abeilles reviennent butiner tes fleurs ! Elles transportent le pollen de fleur en fleur : c’est la pollinisation. Grâce à elles, beaucoup de fruits et de légumes peuvent pousser. Le cristal brille au-dessus de la ruche !');setObjective()},900)}
  else{say(n===1?'Une belle fleur ! Il en faut cinq pour faire revenir les abeilles.':`Encore ${5-n} fleur${5-n>1?'s':''} !`);setObjective()}}});
}
/* ---------- Bonus : les bébés tortues et les arbres ---------- */
function takeTurtle(t){WS.turtles[t.i]=1;save();SFX.tap();say(t.i===0&&turtleN()===0?'Un bébé tortue ! Il veut aller dans la mer. Il te suit : guide-le jusqu’à l’eau, en bas de la plage.':'Il te suit ! Emmène-le jusqu’à la mer.');setObjective()}
function turtleSwims(t){
 WS.turtles[t.i]=2;t.swim=1;SAVE.stars+=3;save();updHUD();SFX.ok();burst(t.p.clone().add(new THREE.Vector3(0,.5,0)),0x7fe3ff,24,4);
 const n=turtleN();toast(`🐢 Tortues : ${n}/4`);
 if(n>=4){setTimeout(()=>{bigText('Bon voyage, les tortues !');SFX.win();giveCostume('tuba');
  say('Les quatre bébés tortues nagent dans la mer ! Dans la vraie vie, les bébés tortues de mer naissent dans le sable et filent vers l’eau, attirés par la lumière de l’horizon. Pour te remercier : un masque et un tuba ! Regarde ta garde-robe.')},600)}
 else if(n===2)askQ({title:'🐢 Une tortue nage ! Une question de Bip',done:first=>{SAVE.stars+=first?2:1;updHUD();say('Il reste encore des bébés tortues au nid !')}});
 else say('Plouf ! Le bébé tortue nage vers le large. Va chercher les autres au nid !');
 setObjective();
}
function plantTree(s){
 WS.trees.push(s.i);save();SFX.unlock();s.sap.visible=false;s.tree.visible=true;s.grow=.01;burst(new THREE.Vector3(s.x,H(s.x,s.z)+1,s.z),0x6fcf7a,24,4);
 const n=treeN();toast(`🌳 Arbres : ${n}/4`);
 if(n>=4)askQ({title:'🌳 Une forêt toute neuve ! Une question de Bip',done:first=>{SAVE.stars+=first?6:3;save();updHUD();bigText('Une nouvelle forêt !');
  say('Bravo ! Les arbres respirent avec leurs feuilles : ils absorbent le gaz carbonique et rejettent de l’oxygène, celui que nous respirons.')}});
 else say(n===1?'Un arbre pousse ! Plante les autres jeunes pousses de la colline.':'Encore un arbre !');
 setObjective();
}
/* ---------- Interactions ---------- */
if(IS_EARTH){
 for(const t of earth.trash)ITEMS.push({pos:()=>t.g.position,r:2.6,icon:t.e,label:'Ramasser',cond:()=>!earth.carry&&!WS.beach.includes(t.i)&&WS.crys[0],act:()=>pickTrash(t)});
 for(const b of earth.bins)ITEMS.push({pos:()=>new THREE.Vector3(b.x,0,b.z),r:3.2,icon:'🗑️',label:`Poubelle ${b.n}`,cond:()=>!!earth.carry,act:()=>throwTrash(b)});
 for(const b of earth.beds)ITEMS.push({pos:()=>new THREE.Vector3(b.x,0,b.z),r:2.8,icon:'🌱',label:'Planter',cond:()=>WS.crys[1]&&!WS.garden.includes(b.i),act:()=>plantFlower(b)});
 for(const t of earth.turtles)ITEMS.push({pos:()=>t.p,r:2.4,icon:'🐢',label:'Bébé tortue',cond:()=>!(WS.turtles[t.i]),act:()=>takeTurtle(t)});
 for(const s of earth.saplings)ITEMS.push({pos:()=>new THREE.Vector3(s.x,0,s.z),r:2.6,icon:'🌳',label:'Planter un arbre',cond:()=>!WS.trees.includes(s.i),act:()=>plantTree(s)});
}
let earthSafe=null;
function updEarth(dt,t){
 if(!IS_EARTH)return;
 // la mer : on ne va pas plus loin que là où l’eau monte aux genoux
 if(H(me.p.x,me.p.z)<WATER-.7&&!me.car){if(earthSafe){me.p.x=earthSafe.x;me.p.z=earthSafe.z}}else earthSafe={x:me.p.x,z:me.p.z};
 earth.foam.forEach((f,i)=>{const k=(t*.12+i/3)%1;f.position.x=146-k*16;f.material.opacity=.4*(1-k)});
 for(const tr of earth.trash)if(tr.g.visible){tr.sp.position.y=1.4+Math.sin(t*2.5+tr.i)*.15;tr.g.children[2].material.opacity=.35+.3*Math.sin(t*3+tr.i)}
 if(earth.carrySp)earth.carrySp.position.set(me.p.x,me.p.y+3.3+Math.sin(t*4)*.08,me.p.z);
 // fleurs et arbres qui poussent
 for(const b of earth.beds)if(b.grow>0&&b.grow<1){b.grow=Math.min(1,b.grow+dt*1.2);b.fl.scale.setScalar(.01+b.grow*(1+.2*Math.sin(b.grow*9)*(1-b.grow)))}
 for(const s of earth.saplings)if(s.grow>0&&s.grow<1){s.grow=Math.min(1,s.grow+dt*.7);s.tree.scale.setScalar(.01+s.grow)}
 // abeilles : elles arrivent de loin, puis tournent de fleur en fleur
 earth.bees.forEach((b,i)=>{if(!b.m.visible)return;const bed=earth.beds[i%5];const a=t*1.6+b.ph;
  const tx=bed.x+Math.cos(a)*1.4,tz=bed.z+Math.sin(a*1.3)*1.4,ty=H(bed.x,bed.z)+2+Math.sin(a*2)*.6;
  if(b.arrive){b.m.position.x+=(tx-b.m.position.x)*dt*1.2;b.m.position.z+=(tz-b.m.position.z)*dt*1.2;b.m.position.y+=(ty-b.m.position.y)*dt*1.2;if(b.m.position.distanceTo(new THREE.Vector3(tx,ty,tz))<1)b.arrive=0}
  else b.m.position.set(tx,ty,tz);b.m.rotation.y=a});
 // tortues : elles suivent le héros, puis nagent vers le large
 let k=0;for(const tu of earth.turtles){const st=WS.turtles[tu.i]||0;
  if(tu.swim>0){tu.swim+=dt;tu.p.x+=dt*4;tu.g.position.set(tu.p.x,WATER+.05,tu.p.z);if(tu.swim>5){tu.g.visible=false;tu.swim=0}continue}
  if(st===1){k++;const tx=me.p.x-Math.sin(me.yaw)*(1.6+k*.9),tz=me.p.z-Math.cos(me.yaw)*(1.6+k*.9);const d=Math.hypot(tx-tu.p.x,tz-tu.p.z);
   if(d>25){tu.p.set(tx,0,tz)}else if(d>.3){const sp=Math.min(7,d*2.2);tu.p.x+=(tx-tu.p.x)/d*sp*dt;tu.p.z+=(tz-tu.p.z)/d*sp*dt;tu.g.rotation.y=Math.atan2(tx-tu.p.x,tz-tu.p.z)}
   if(H(tu.p.x,tu.p.z)<WATER+.15&&state==='play')turtleSwims(tu)}
  if(st!==2){tu.p.y=Math.max(H(tu.p.x,tu.p.z),WATER);tu.g.position.set(tu.p.x,tu.p.y+Math.abs(Math.sin(t*8+tu.i))*.05,tu.p.z)}}
 // cristaux 2 et 3 : ils apparaissent quand la mission est finie
 crystals[1].g.visible=!WS.crys[1]&&beachN()>=9;crystals[2].g.visible=!WS.crys[2]&&gardenN()>=5;
 if(state==='play'){for(const i of[1,2]){const c=crystals[i].g;if(c.visible&&Math.hypot(me.p.x-c.position.x,me.p.z-c.position.z)<2.4&&Math.abs(me.p.y-c.position.y)<4)getCrystal(i)}}
}
function earthTarget(){
 if(boss.on&&boss.phase!=='flee')return[boss.p.x,boss.p.z,'Casse le bouclier du Capitaine Grisaille'];
 if(!WS.crys[0]){if(WS.camp)return[P.camp[0],P.camp[1],'Ouvre le cadenas de la cage avec le mot magique'];
  const left=robots.filter(r=>r.camp&&r.alive&&r.state!=='poof');let near=null,nd=1e9;for(const r of left){const d=Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z);if(d<nd){nd=d;near=r}}
  if(near&&Math.hypot(me.p.x-P.camp[0],me.p.z-P.camp[1])<45)return[near.p.x,near.p.z,left.length>1?`Libère le camp de la forêt : encore ${left.length} Ronchonbots`:'Plus qu’un Ronchonbot ! Suis le rayon de lumière'];
  return[P.camp[0],P.camp[1],'Libère le camp des Ronchonbots, dans la forêt']}
 if(!WS.crys[1]){
  if(earth.carry)return[P.beach[0]-8,P.beach[1],`Trouve la bonne poubelle pour ${earth.carry.n}`];
  if(beachN()>=9)return[crystals[1].g.position.x,crystals[1].g.position.z,'Prends le cristal sur le château de sable'];
  let best=null,bd=1e9;for(const t of earth.trash)if(!WS.beach.includes(t.i)){const d=Math.hypot(t.x-me.p.x,t.z-me.p.z);if(d<bd){bd=d;best=t}}
  return[best.x,best.z,`Nettoie la plage : ramasse les déchets et trie-les (${beachN()}/9)`]}
 if(!WS.crys[2]){if(gardenN()>=5)return[P.garden[0],P.garden[1],'Prends le cristal au-dessus de la ruche'];
  const b=earth.beds.find(b=>!WS.garden.includes(b.i));return[b.x,b.z,`Jardin des abeilles : plante les fleurs (${gardenN()}/5)`]}
 if(!WS.boss)return[P.ship[0],P.ship[1],'Retourne au vaisseau avec les trois cristaux de la Terre'];
 if(earth.carry)return[P.beach[0]-8,P.beach[1],'Trie le déchet'];
 if((WS.turtles||[]).some(v=>v===1)){// des tortues te suivent : direction la mer
  return[150,me.p.z,'Emmène les bébés tortues jusqu’à la mer']}
 if(turtleN()<4)return[P.nest[0],P.nest[1],`La Terre est libre ! Aide les bébés tortues à rejoindre la mer (${turtleN()}/4)`];
 if(treeN()<4)return[P.hill[0],P.hill[1],`Plante les arbres de la colline (${treeN()}/4)`];
 for(const b of beacons)if(!WS.facts.includes(b.i))return[b.g.position.x,b.g.position.z,`Trouve les balises bleues (${WS.facts.length}/${WFACTS.length})`];
 return[P.ship[0],P.ship[1],'La Terre est libre ! Monte dans la Comète pour voir ta galaxie'];
}
function earthMap(c,tx,tz){
 if(!IS_EARTH)return;c.font='18px sans-serif';
 if(WS.crys[0]&&!WS.crys[1])for(const t of earth.trash)if(t.g.visible)c.fillText(t.e,tx(t.x),tz(t.z));
 c.fillText('🗑️',tx(P.beach[0]-8),tz(P.beach[1]));c.fillText('🐝',tx(P.garden[0]),tz(P.garden[1]));
 if(turtleN()<4)c.fillText('🐢',tx(P.nest[0]),tz(P.nest[1]));if(treeN()<4)c.fillText('🌱',tx(P.hill[0]),tz(P.hill[1]));
 c.fillText('🗼',tx(126),tz(96));c.font='22px sans-serif';
}
