// Analyse de portée au-dessus d'acorn, pour le découpage du jeu par lieu (voir construire.mjs).
// Pour un morceau de code : les noms déclarés au premier niveau, et les noms « libres » (utilisés mais déclarés ailleurs),
// avec la position exacte de chaque utilisation pour pouvoir la réécrire.
import * as acorn from './acorn.mjs';

export function parse(src){
  return acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true});
}

// Le même code sans ses commentaires : le texte construit est plus léger à télécharger (un tiers de la partie « noyau » d'un monstre est du commentaire).
// On s'appuie sur l'analyseur, pas sur une recherche de texte : un « // » dans une chaîne ou un modèle de texte n'est pas un commentaire.
// Une ligne qui ne contenait qu'un commentaire disparaît ; un commentaire au milieu du code laisse une espace, ou un saut de ligne s'il en contenait un.
export function sansCommentaires(src){
  const C=[];
  acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',allowAwaitOutsideFunction:true,onComment:(bloc,texte,debut,fin)=>C.push([debut,fin,bloc&&/[\n\u2028\u2029]/.test(texte)])});
  let out='',pos=0;
  for(const [a,b,saut] of C){
    let d=a,f=b;
    while(d>pos&&(src[d-1]===' '||src[d-1]==='\t'))d--;
    while(f<src.length&&(src[f]===' '||src[f]==='\t'))f++;
    const seul=(d===0||src[d-1]==='\n')&&(f===src.length||src[f]==='\n');
    if(seul){out+=src.slice(pos,d);pos=Math.min(src.length,f+1)}          // toute la ligne s'en va, son saut de ligne aussi
    else{out+=src.slice(pos,a)+(saut?'\n':b<src.length&&src[b]!=='\n'&&a>0&&src[a-1]!=='\n'?' ':'');pos=b}
  }
  return out+src.slice(pos);
}
// Deux codes ont-ils exactement la même structure ? (types des nœuds, noms, valeurs ; les positions ne comptent pas)
// La construction s'en sert pour prouver que retirer les commentaires n'a rien changé au programme.
export function memeArbre(a,b){
  if(a===b)return true;
  if(typeof a!==typeof b||a===null||b===null||typeof a!=='object'){
    if(a instanceof RegExp||b instanceof RegExp)return String(a)===String(b);
    return typeof a==='bigint'&&typeof b==='bigint'?a===b:Object.is(a,b);
  }
  if(a instanceof RegExp||b instanceof RegExp)return String(a)===String(b);
  if(Array.isArray(a)!==Array.isArray(b))return false;
  if(Array.isArray(a)){if(a.length!==b.length)return false;for(let i=0;i<a.length;i++)if(!memeArbre(a[i],b[i]))return false;return true}
  for(const k in a){if(k==='start'||k==='end'||k==='loc'||k==='range')continue;if(!memeArbre(a[k],b[k]))return false}
  for(const k in b){if(k==='start'||k==='end'||k==='loc'||k==='range')continue;if(!(k in a))return false}
  return true;
}

function patNames(p,out){
  if(!p)return out;
  switch(p.type){
    case 'Identifier':out.push(p);break;
    case 'ObjectPattern':for(const pr of p.properties)patNames(pr.type==='RestElement'?pr.argument:pr.value,out);break;
    case 'ArrayPattern':for(const e of p.elements)if(e)patNames(e,out);break;
    case 'RestElement':patNames(p.argument,out);break;
    case 'AssignmentPattern':patNames(p.left,out);break;
    default:break;
  }
  return out;
}
const isFn=n=>n.type==='FunctionDeclaration'||n.type==='FunctionExpression'||n.type==='ArrowFunctionExpression';

// les `var` d'un corps de fonction (sans descendre dans les fonctions imbriquées)
function collectVars(node,out){
  if(!node||typeof node.type!=='string')return;
  if(node.type==='VariableDeclaration'&&node.kind==='var')for(const d of node.declarations)for(const id of patNames(d.id,[]))out.add(id.name);
  for(const k in node){
    if(k==='type'||k==='start'||k==='end')continue;
    const v=node[k];
    if(Array.isArray(v)){for(const c of v)if(c&&typeof c.type==='string'&&!isFn(c))collectVars(c,out)}
    else if(v&&typeof v.type==='string'&&!isFn(v))collectVars(v,out);
  }
}
function lexDecls(stmts,scope,kinds){
  for(const s of stmts){
    if(!s)continue;
    if(s.type==='VariableDeclaration'&&s.kind!=='var')for(const d of s.declarations)for(const id of patNames(d.id,[])){scope.add(id.name);if(kinds)kinds.set(id.name,s.kind)}
    else if(s.type==='FunctionDeclaration'&&s.id){scope.add(s.id.name);if(kinds)kinds.set(s.id.name,'function')}
    else if(s.type==='ClassDeclaration'&&s.id){scope.add(s.id.name);if(kinds)kinds.set(s.id.name,'class')}
  }
}

/* Renvoie :
   top       Map(nom → 'const'|'let'|'var'|'function'|'class') : déclarations de premier niveau
   topWrites Set(nom) : noms de premier niveau réaffectés dans ce même morceau
   free      Map(nom → {occ:[{start,end,sh}], w:bool}) : noms libres ; sh = propriété abrégée ({x}) ; w = écrit au moins une fois */
export function analyse(ast){
  const top=new Map(),free=new Map(),topWrites=new Set();
  let topScope=null;
  const level=(chain,name)=>{for(let i=chain.length-1;i>=0;i--)if(chain[i].has(name))return i;return -1};
  function ref(id,chain,write,sh){
    const l=level(chain,id.name);
    if(l>=0){if(write&&chain[l]===topScope)topWrites.add(id.name);return}
    let f=free.get(id.name);if(!f){f={occ:[],w:false};free.set(id.name,f)}
    if(write)f.w=true;
    if(!f.occ.some(o=>o.start===id.start))f.occ.push({start:id.start,end:id.end,sh:!!sh});
  }
  function target(p,chain,alsoRead,sh){ // cible d'une affectation
    if(!p)return;
    switch(p.type){
      case 'Identifier':ref(p,chain,true,sh);break;
      case 'ObjectPattern':for(const pr of p.properties){if(pr.type==='RestElement')target(pr.argument,chain);else{if(pr.computed)visit(pr.key,chain);target(pr.value,chain,false,pr.shorthand)}}break;
      case 'ArrayPattern':for(const e of p.elements)if(e)target(e,chain);break;
      case 'RestElement':target(p.argument,chain);break;
      case 'AssignmentPattern':target(p.left,chain,false,sh);visit(p.right,chain);break;
      default:visit(p,chain);
    }
  }
  function declPat(p,chain){ // motif d'une déclaration : seules les valeurs par défaut et les clés calculées sont des expressions
    if(!p)return;
    switch(p.type){
      case 'ObjectPattern':for(const pr of p.properties){if(pr.type==='RestElement')declPat(pr.argument,chain);else{if(pr.computed)visit(pr.key,chain);declPat(pr.value,chain)}}break;
      case 'ArrayPattern':for(const e of p.elements)if(e)declPat(e,chain);break;
      case 'RestElement':declPat(p.argument,chain);break;
      case 'AssignmentPattern':declPat(p.left,chain);visit(p.right,chain);break;
      default:break;
    }
  }
  function fn(node,chain){
    const sc=new Set();
    if(node.type==='FunctionExpression'&&node.id)sc.add(node.id.name);
    if(node.type!=='ArrowFunctionExpression')sc.add('arguments');
    for(const p of node.params)for(const id of patNames(p,[]))sc.add(id.name);
    const ch=[...chain,sc];
    for(const p of node.params)declPat(p,ch);
    if(node.body.type==='BlockStatement'){
      collectVars(node.body,sc);lexDecls(node.body.body,sc);
      for(const s of node.body.body)visit(s,ch);
    }else visit(node.body,ch);
  }
  function visit(node,chain){
    if(!node||typeof node.type!=='string')return;
    switch(node.type){
      case 'Identifier':ref(node,chain,false);return;
      case 'Program':{const sc=new Set();topScope=sc;const vars=new Set();collectVars(node,vars);lexDecls(node.body,sc,top);for(const v of vars){sc.add(v);if(!top.has(v))top.set(v,'var')}for(const s of node.body)visit(s,[...chain,sc]);return}
      case 'BlockStatement':case 'StaticBlock':{const sc=new Set();lexDecls(node.body,sc);for(const s of node.body)visit(s,[...chain,sc]);return}
      case 'SwitchStatement':{visit(node.discriminant,chain);const sc=new Set();for(const c of node.cases)lexDecls(c.consequent,sc);const ch=[...chain,sc];for(const c of node.cases){if(c.test)visit(c.test,ch);for(const s of c.consequent)visit(s,ch)}return}
      case 'ForStatement':case 'ForInStatement':case 'ForOfStatement':{
        const sc=new Set();const init=node.type==='ForStatement'?node.init:node.left;
        if(init&&init.type==='VariableDeclaration'&&init.kind!=='var')for(const d of init.declarations)for(const id of patNames(d.id,[]))sc.add(id.name);
        const ch=[...chain,sc];
        if(init){if(init.type==='VariableDeclaration'||node.type==='ForStatement')visit(init,ch);else target(init,ch)}
        if(node.type==='ForStatement'){visit(node.test,ch);visit(node.update,ch)}else visit(node.right,ch);
        visit(node.body,ch);return}
      case 'VariableDeclaration':for(const d of node.declarations){declPat(d.id,chain);if(d.init)visit(d.init,chain)}return;
      case 'FunctionDeclaration':case 'FunctionExpression':case 'ArrowFunctionExpression':fn(node,chain);return;
      case 'ClassDeclaration':case 'ClassExpression':{visit(node.superClass,chain);const sc=new Set();if(node.id)sc.add(node.id.name);const ch=[...chain,sc];for(const m of node.body.body){if(m.type==='StaticBlock'){visit(m,ch);continue}if(m.computed)visit(m.key,ch);visit(m.value,ch)}return}
      case 'CatchClause':{const sc=new Set();if(node.param)for(const id of patNames(node.param,[]))sc.add(id.name);const ch=[...chain,sc];declPat(node.param,ch);visit(node.body,ch);return}
      case 'AssignmentExpression':target(node.left,chain,node.operator!=='=');visit(node.right,chain);return;
      case 'UpdateExpression':if(node.argument.type==='Identifier')ref(node.argument,chain,true);else visit(node.argument,chain);return;
      case 'MemberExpression':visit(node.object,chain);if(node.computed)visit(node.property,chain);return;
      case 'Property':if(node.computed)visit(node.key,chain);
        if(node.shorthand&&node.value.type==='Identifier')ref(node.value,chain,false,true);else visit(node.value,chain);return;
      case 'MethodDefinition':case 'PropertyDefinition':if(node.computed)visit(node.key,chain);visit(node.value,chain);return;
      case 'LabeledStatement':visit(node.body,chain);return;
      case 'BreakStatement':case 'ContinueStatement':case 'MetaProperty':return;
      case 'ImportDeclaration':case 'ExportNamedDeclaration':case 'ExportDefaultDeclaration':case 'ExportAllDeclaration':throw new Error('import ou export inattendu dans un fichier du jeu');
      default:
        for(const k in node){
          if(k==='type'||k==='start'||k==='end')continue;
          const v=node[k];
          if(Array.isArray(v)){for(const c of v)if(c&&typeof c.type==='string')visit(c,chain)}
          else if(v&&typeof v.type==='string')visit(v,chain);
        }
    }
  }
  visit(ast,[]);
  return {top,topWrites,free};
}
