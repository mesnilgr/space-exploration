/* =====================================================================
   BRUITS : quand un personnage dit « Bzzz », « Pouet pouet » ou « Pschitt »,
   on joue un vrai bruit au lieu de laisser la voix épeler les lettres.
   parler(texte) alterne voix et bruits dans l'ordre de la phrase.
   Les questions et les mots à écrire passent toujours par speak(), jamais ici.
   ===================================================================== */
// bruit filtré qui glisse d'une fréquence à l'autre (souffle, chut, vapeur…)
let brOut=null;
function brSouffle(at,d,f0,f1,v,q=1,type='bandpass',att=.03){
 const n=Math.ceil(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
 const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(f1,at+d);
 const g=AC.createGain();g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(v,at+Math.min(att,d*.4));g.gain.setValueAtTime(v,at+d*.55);g.gain.exponentialRampToValueAtTime(.0001,at+d);
 s.connect(f);f.connect(g);g.connect(brOut);s.start(at);s.stop(at+d)}
// note qui suit une courbe [temps, fréquence], avec vibrato et filtre en option
function brNote(at,pts,v,type='sine',o={}){
 const os=AC.createOscillator(),g=AC.createGain(),d=pts[pts.length-1][0];os.type=type;os.frequency.setValueAtTime(pts[0][1],at);
 for(const[t,f]of pts.slice(1))os.frequency.exponentialRampToValueAtTime(f,at+t);
 if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg);lg.connect(os.frequency);l.start(at);l.stop(at+d)}
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(v,at+(o.att||.008));if(o.tenu)g.gain.setValueAtTime(v,at+d*.75);g.gain.exponentialRampToValueAtTime(.0001,at+d);
 let out=os;for(const[f,q,t]of o.filtres||[]){const b=AC.createBiquadFilter();b.type=t||'bandpass';b.frequency.value=f;b.Q.value=q;out.connect(b);out=b}
 out.connect(g);g.connect(brOut);os.start(at);os.stop(at+d+.02)}
// voyelle rigolote : une source riche passée dans deux formants (rires, éternuement)
function brVoix(at,f0,f1,d,v,F){for(const[f,a]of F)brNote(at,[[0,f0],[d,f1]],v*a,'sawtooth',{att:.02,filtres:[[f,7]]});brSouffle(at,Math.min(.07,d),2200,1500,v*.12,1)}
const BR_I=[[340,1],[2300,1.5],[3000,.8]],BR_A=[[760,1.5],[1300,1.2],[2600,.4]],BR_OU=[[330,1.4],[800,.8]];
// chaque bruit : (t, k) → durée en secondes ; k = numéro de la répétition (pour varier la hauteur)
const BRUITS={
 bip:(t,k)=>{brNote(t,[[0,k%2?1250:950],[.09,k%2?1250:950]],.13,'square',{tenu:1,filtres:[[2600,.7,'lowpass']]});brNote(t,[[0,k%2?2500:1900],[.09,k%2?2500:1900]],.05,'sine',{tenu:1});return .13},
 chut:t=>{brSouffle(t,.75,2600,3300,.34,.9,'bandpass',.09);brSouffle(t,.75,5200,4600,.12,1.2,'bandpass',.09);return .8},
 pschitt:t=>{brSouffle(t,.05,1800,5000,.4,.8);brSouffle(t+.04,.6,7000,3800,.3,.7,'highpass',.01);return .62},
 siffle:t=>{brSouffle(t,.7,6800,5600,.26,1.6,'bandpass',.06);return .72},
 pfff:t=>{brSouffle(t,.65,1500,480,.42,.6,'bandpass',.02);brSouffle(t,.4,3600,1500,.12,.7);return .66},
 bzz:t=>{brNote(t,[[0,185],[.25,230],[.5,190],[.75,250]],.13,'sawtooth',{att:.06,tenu:1,vib:[27,16],filtres:[[1500,.8,'lowpass']]});brNote(t,[[0,372],[.25,455],[.5,385],[.75,505]],.05,'square',{att:.06,tenu:1,vib:[27,28],filtres:[[2400,.8]]});return .78},
 tut:t=>{for(const f of[415,523])brNote(t,[[0,f],[.03,f*1.01],[.28,f]],.13,'sawtooth',{att:.02,tenu:1,filtres:[[1800,.8,'lowpass']]});return .34},
 pouet:t=>{brNote(t,[[0,210],[.07,330],[.24,255]],.42,'sawtooth',{att:.015,tenu:1,filtres:[[950,3.5]]});brNote(t,[[0,210],[.07,330],[.24,255]],.18,'square',{tenu:1,filtres:[[2100,5]]});return .28},
 boum:t=>{brNote(t,[[0,150],[.1,62],[.7,34]],.6,'sine',{att:.004});brSouffle(t,.5,900,90,.4,.5,'lowpass',.004);brSouffle(t,.05,2500,900,.2,.6);return .6},
 boing:t=>{brNote(t,[[0,130],[.08,300],[.62,175]],.34,'triangle',{vib:[13,42]});brNote(t,[[0,390],[.08,900],[.45,530]],.08,'sine',{vib:[13,110]});return .55},
 clac:t=>{brSouffle(t,.035,3200,1700,.6,1.6,'bandpass',.002);brNote(t,[[0,1150],[.05,640]],.2,'triangle',{att:.002});return .17},
 crac:t=>{for(let i=0;i<7;i++)brSouffle(t+i*.028+Math.random()*.018,.03,1500+Math.random()*2800,900,.42-.03*i,1.4,'bandpass',.002);brNote(t,[[0,240],[.16,90]],.16,'triangle');return .34},
 toc:t=>{brNote(t,[[0,560],[.02,430],[.1,390]],.42,'sine',{att:.002});brSouffle(t,.02,1800,900,.3,1,'bandpass',.002);return .2},
 ding:t=>{for(const[f,v,d]of[[1318,.2,1],[2637,.09,.7],[3960,.05,.4]])brNote(t,[[0,f],[d,f]],v,'sine',{att:.003});return .42},
 dong:t=>{for(const[f,v,d]of[[262,.28,1.2],[524,.12,.9],[785,.07,.6]])brNote(t,[[0,f],[d,f]],v,'sine',{att:.004});return .6},
 plop:t=>{brNote(t,[[0,300],[.09,1150]],.36,'sine',{att:.004});return .2},
 plouf:t=>{brNote(t,[[0,420],[.16,120]],.3,'sine');brSouffle(t+.05,.6,2600,500,.36,.6,'bandpass',.02);for(let i=0;i<4;i++)brNote(t+.3+i*.09,[[0,420+i*90],[.06,900+i*130]],.09);return .75},
 glou:(t,k)=>{const f=k%2?215:255;brNote(t,[[0,f],[.05,f*.75],[.15,f*2.1]],.42,'sine',{att:.01});brNote(t+.03,[[0,f*2],[.09,f*3.4]],.08);return .2},
 gloup:t=>{brNote(t,[[0,330],[.1,130],[.17,420]],.42,'sine');return .3},
 atchoum:t=>{brVoix(t,300,420,.34,.2,BR_A);brSouffle(t+.4,.12,3000,4200,.5,.8,'bandpass',.004);brSouffle(t+.46,.45,3600,700,.42,.6);brVoix(t+.44,330,150,.3,.2,BR_OU);return .95},
 crunch:t=>{for(let i=0;i<11;i++)brSouffle(t+i*.024+Math.random()*.014,.04,700+Math.random()*3400,600,.36,1.1,'bandpass',.002);return .38},
 vroum:t=>{const p=[[0,58],[.18,135],[.32,105],[.75,210]];brNote(t,p,.3,'sawtooth',{att:.05,tenu:1,vib:[21,7],filtres:[[620,1,'lowpass']]});brNote(t,p.map(([a,f])=>[a,f*.5]),.2,'square',{att:.05,tenu:1,filtres:[[300,1,'lowpass']]});return .8},
 grr:t=>{brNote(t,[[0,92],[.3,112],[.65,74]],.36,'sawtooth',{att:.06,tenu:1,vib:[24,22],filtres:[[520,1.5]]});brSouffle(t,.6,420,260,.2,1.5,'bandpass',.08);return .68},
 ron:t=>{brNote(t,[[0,64],[.4,88],[.55,70]],.3,'sawtooth',{att:.12,tenu:1,vib:[19,14],filtres:[[330,1.2,'lowpass']]});brSouffle(t+.6,.4,900,1500,.09,1.2,'bandpass',.12);return 1},
 burp:t=>{brNote(t,[[0,92],[.25,68],[.6,48]],.34,'sawtooth',{att:.03,tenu:1,vib:[17,14],filtres:[[430,1.6]]});return .65},
 hihi:(t,k)=>{const f=[560,620,540,500][k%4];brVoix(t,f,f*.86,.11,.24,BR_I);return .15},
 haha:(t,k)=>{const f=[330,350,310,285][k%4];brVoix(t,f,f*.82,.15,.26,BR_A);return .2},
 snif:t=>{brSouffle(t,.16,1300,3200,.3,1.6,'bandpass',.05);brSouffle(t+.24,.2,1500,3800,.32,1.6,'bandpass',.06);return .5},
 paf:t=>{brSouffle(t,.1,2200,500,.6,.7,'bandpass',.002);brNote(t,[[0,190],[.12,75]],.34,'sine',{att:.003});return .24},
 hic:t=>{brNote(t,[[0,420],[.04,980],[.11,760]],.3,'triangle',{att:.004});brSouffle(t,.03,1800,1200,.2,1,'bandpass',.002);return .26},
 brr:t=>{for(let i=0;i<9;i++)brSouffle(t+i*.055,.04,1300,700,.36,1.5,'bandpass',.003);brNote(t,[[0,150],[.5,125]],.14,'sawtooth',{att:.04,tenu:1,vib:[18,20],filtres:[[600,1.2]]});return .56},
 pfiou:t=>{brNote(t,[[0,900],[.16,1900],[.62,520]],.2,'sine',{att:.04,tenu:1});brSouffle(t,.6,2400,900,.1,2);return .62},
 clang:t=>{for(const[f,v,d]of[[523,.18,.8],[1187,.14,.6],[1741,.1,.45],[2963,.07,.3]])brNote(t,[[0,f],[d,f*.99]],v,'triangle',{att:.002});brSouffle(t,.05,4000,1800,.4,.8,'bandpass',.002);return .5},
 bee:t=>{for(const[f,a]of BR_A)brNote(t,[[0,430],[.12,470],[.6,400]],.2*a,'sawtooth',{att:.03,tenu:1,vib:[9,26],filtres:[[f*.85,6]]});return .64},
 keuh:t=>{brSouffle(t,.05,1200,900,.5,.9,'bandpass',.003);brVoix(t+.02,190,140,.16,.24,BR_A);brSouffle(t+.05,.16,1500,700,.25,.8);return .3},
 miaou:t=>{for(const[f,a]of[[700,1.2],[1500,1.4],[2700,.5]])brNote(t,[[0,420],[.18,720],[.6,380]],.22*a,'sawtooth',{att:.07,tenu:1,filtres:[[f,5]]});return .66},
 bloup:(t,k)=>{const f=k%2?660:523;[1,1.5,1.26,2].forEach((m,i)=>brNote(t+i*.055,[[0,f*m],[.05,f*m]],.12,'square',{tenu:1,filtres:[[3000,.7,'lowpass']]}));brNote(t+.24,[[0,f*.5],[.12,f*.45]],.1,'square',{filtres:[[2000,.7,'lowpass']]});return .4},
 tac:t=>{brSouffle(t,.09,2600,1700,.55,.9,'bandpass',.002);brNote(t,[[0,330],[.06,240]],.2,'triangle',{att:.002});return .16},
 // « Blub ! » : des bulles qui remontent, graves puis aiguës (Abyssou, jour 22)
 blub:(t,k)=>{const f=k%2?300:240;[0,.07,.15].forEach((d,i)=>brNote(t+d,[[0,f*(1+i*.35)],[.06,f*(1.9+i*.5)]],.2,'sine',{att:.004}));brSouffle(t,.12,900,1800,.05,2);return .3},
 zou:t=>{brSouffle(t,.5,500,3800,.34,1.6,'bandpass',.12);brNote(t,[[0,280],[.45,1250]],.09,'sine',{att:.06});return .52}
};
// volume de chaque bruit, mesuré pour qu'ils s'entendent tous aussi bien que la voix
const BR_VOL={bip:1.3,chut:1.7,pschitt:0.9,siffle:2.2,pfff:1.7,bzz:2.0,tut:1.5,pouet:2.0,boum:0.9,boing:1.8,clac:2.0,crac:2.8,toc:1.6,ding:1.8,dong:1.4,plop:2.1,plouf:1.7,glou:1.5,gloup:1.7,atchoum:1.6,crunch:2.2,vroum:0.6,grr:2.1,ron:1.3,burp:2.5,hihi:7,haha:6.0,snif:4.2,paf:1.2,hic:2.5,brr:3.1,pfiou:0.9,clang:1.6,bee:3.2,zou:3.4,bloup:2.2,blub:2.4,keuh:2.4,miaou:1.7,tac:1.6};
// quel texte donne quel bruit ; les répétitions (« Pouet pouet ») jouent le bruit plusieurs fois
const BR_MOTS=[
 ['bip','bi+p',2],// un seul « Bip » est le prénom du droïde : la voix le dit
 ['pschitt','p+s+c?h+i*t*|p+s{2,}t*'],['hic','hic'],['brr','brr+'],['pfiou','pfiou+'],['clang','cla+ng'],['keuh','keuh'],['miaou','mia+ou+'],['bee','bê{2,}'],['siffle','t?s{3,}|ts{2,}'],['pfff','p+f{2,}[a-zé]*|f{3,}[a-zé]*'],['bzz','b?z{3,}|bzz+|z(?: z)+'],['tut','t+u+t+'],
 ['pouet','pou[eë]t'],['boum','badabou+m|bou+m|bada+m'],['boing','boi+ng'],['clac','cl[ai]c'],['crac','cra+c'],['toc','toc'],['tac','tac'],['ding','di+ng'],['dong','[db]o+ng'],
 ['plop','[pb]lo+p'],['plouf','plou+f|splash'],['gloup','glou+p'],['glou','glou'],['atchoum','a+tch(?:ou+|a+)m'],['crunch','s?crunch|scro+tch'],['vroum','vrou+m'],
 ['ron','r{2,}on|ron',0],['grr','[gk]?r{3,}|grr+'],['burp','bu+rp'],['hihi','hi',2],['haha','[hg]a',2],['snif','sni+f+'],['paf','pa+f'],['zou','zou{2,}|w+i{3,}z*'],['bloup','blou+p'],['blub','blu+b'],['chut','ch{2,}u*t?|s+h{2,}u*t*']
].map(([id,r,min])=>({id,min:id==='ron'?1:min||1,one:new RegExp(`^(?:${r})$`,'i'),
 re:new RegExp(`(?<![\\wà-ÿ’'-])(?:${r})(?:[ ,!…-]+(?:${r}))*(?![\\wà-ÿ’'-]|, le)[ ]?[!…?]*`,'gi')}));
// « Bip ! » et « Chut ! » en début de phrase sont de vrais bruits ; ailleurs, Chut est le monstre voleur de sons
const BR_CHUT=/(^|[.!?…«»:]\s*)(chut|bip)(?=\s*[!…])/gi;
/** Découpe un texte en morceaux : {v:'texte à dire'} ou {b:'bruit',n:répétitions}. */
function decoupeBruits(t){
 t=t.replace(/[«»]/g,' ');const hits=[];
 const add=(a,z,b,n)=>{if(!hits.some(h=>a<h.z&&z>h.a))hits.push({a,z,b,n})};
 // « Bip : … » : le droïde s'annonce par un bip-bip au lieu de dire son nom
 for(const m of t.matchAll(/(^|[.!?…]\s*)Bip :/g))add(m.index+m[1].length,m.index+m[0].length,'bip',2);
 for(const m of t.matchAll(BR_CHUT)){const a=m.index+m[1].length;const c=m[2].toLowerCase();add(a,a+m[2].length,c,c==='bip'?2:1)}
 for(const M of BR_MOTS)for(const m of t.matchAll(M.re)){const n=m[0].split(/[ ,!…?-]+/).filter(w=>M.one.test(w)).length||1;
  if(n<M.min)continue;add(m.index,m.index+m[0].length,M.id,Math.min(4,n))}
 // « bip » en minuscules : le bruit d'une machine
 for(const m of t.matchAll(/(?<![\wà-ÿ-])bip(?: bip)*(?![\wà-ÿ-])/g))add(m.index,m.index+m[0].length,'bip',m[0].split(' ').length);
 hits.sort((x,y)=>x.a-y.a);const out=[];let p=0;
 const dire=s=>{s=s.replace(/^[\s,.!?…:;-]+/,'').trim();if(/[\wà-ÿ]/.test(s))out.push({v:s})};
 for(const h of hits){dire(t.slice(p,h.a));out.push({b:h.b,n:h.n});p=h.z}
 dire(t.slice(p));return out}
function bruit(id,n=1){if(!AC||AC.state!=='running')return 0;brOut=AC.createGain();brOut.gain.value=BR_VOL[id]||1;brOut.connect(master);let t=AC.currentTime+.02,d=0;for(let k=0;k<n;k++){const x=BRUITS[id](t+d,k);d+=x}return d}
let parleNo=0;
function parler(t,funny,tenir){
 const L=decoupeBruits(t);if(!L.some(x=>x.b)){speak(t,funny,tenir);return}
 const no=(speak('',funny),parleNo);let i=0;
 // ce qui reste à dire avec la voix, si elle n'a pas pu partir (voir voixGeste)
 const voix=L.filter(x=>x.v).map(x=>x.v).join(' ');voixDem=voix?{t:voix,funny,q:performance.now(),vu:false,redit:0,tenir:tenir||null}:null;
 voixChaine=no;// tant que cette phrase n'est pas finie (bruits compris), « la voix parle »
 const suite=()=>{if(no!==parleNo)return;if(i>=L.length){if(voixChaine===no)voixChaine=0;return}const x=L[i++];
  if(x.b){setTimeout(suite,bruit(x.b,x.n)*1000+60);return}
  let fait=false;const fini=()=>{if(!fait){fait=true;suite()}};
  if(!dire(x.v,funny,fini)){fini();return}
  setTimeout(()=>{if(!fait&&window.speechSynthesis&&!speechSynthesis.speaking)fini()},1500+x.v.length*60);setTimeout(fini,3000+x.v.length*130)};
 suite()}
