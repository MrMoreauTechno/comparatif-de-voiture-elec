import {useEffect,useState} from 'react';
/* Photos libres. Pour chaque voiture, plusieurs sources à la suite :
   1. image principale de l'article Wikipédia, 2. autres images de l'article,
   3. recherche Wikipédia (en, fr, de), 4. recherche Wikimedia Commons, stricte puis large.
   Les serveurs limitent le débit : on passe par deux files d'attente, avec nouveaux essais. */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function pool(max){let n=0;const q=[];const next=()=>{while(n<max&&q.length){n++;const {f,ok,ko}=q.pop();f().then(ok,ko).finally(()=>{n--;next()})}};
  return f=>new Promise((ok,ko)=>{q.push({f,ok,ko});next()})}
const net=pool(5),imgs=pool(6);
// Si rien ne répond du tout (aperçu qui bloque Internet, hors ligne), on arrête vite et on le dit
let good=0,bad=0,shut=false;const ears=new Set();
const ok=()=>{good++;if(shut){shut=false;ears.forEach(f=>f(false))}},ko=()=>{bad++;if(!good&&bad>=4&&!shut){shut=true;ears.forEach(f=>f(true))}};
export function useBlocked(){const [b,s]=useState(shut);useEffect(()=>{ears.add(s);return()=>ears.delete(s)},[]);return b}
const cut=ms=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal};
const api=(h,q)=>net(async()=>{for(let k=0;;k++){if(shut)throw Error('bloque');let r;try{r=await fetch(`https://${h}/w/api.php?format=json&formatversion=2&origin=*&${new URLSearchParams(q)}`,{signal:cut(9000)})}catch{}
  if(r?.ok){ok();return r.json()}if(!r)ko();if(k>=(r?4:2))throw Error('api');await sleep((+(r?.headers.get('retry-after')||0)*1000)||600*2**k+Math.random()*400)}});
const ready={};
const load=src=>ready[src]||(ready[src]=imgs(async()=>{for(let k=0;;k++){const done1=await new Promise(f=>{const i=new Image(),t=setTimeout(()=>f(false),15000);i.onload=()=>{clearTimeout(t);f(true)};i.onerror=()=>{clearTimeout(t);f(false)};i.src=src});
  if(done1)return src;if(shut||k>=3){delete ready[src];throw Error('img')}await sleep(1000*2**k+Math.random()*600)}}));

const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[_().,°]/g,' ');
const SOFT=new Set('electric electrique e-tech etech electrified ev e combi verso xl crossover sedan the'.split(' '));
const words=t=>plain(t).split(/[\s-]+/).filter(Boolean);
const has=(title,ws)=>{const p=' '+words(title).join(' ')+' ',j=p.replace(/ /g,'');return ws.every(w=>w.length<3?p.includes(` ${w} `)||j.includes(w):j.includes(w))};
const strict=t=>words(t).filter(w=>!/^(19|20)\d\d$/.test(w)),loose=t=>{const w=strict(t).filter(w=>!SOFT.has(w));return w.length>1?w:strict(t)};
const NOPE=/badge|engine|logo|wheel|rim|charg|emblem|police|taxi|crash|accident|platform|chassis|batter|map|flag|icon|\.svg|\.pdf|\.tif|\.gif|\.webm|\.ogv/i;
const INT=/interior|innen|cockpit|dashboard|interieur|int[ée]rieur|seats?\b|boot|trunk|kofferraum/i,REAR=/rear|heck|\bback\b|arri[eè]re|hinten|tail/i,SIDE=/\bside|profil|seite/i,FRONT=/front|vorne|\bavant\b/i;
const link=f=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(f.replace(/^[^:]+:/,'').replace(/ /g,'_'));
const info={prop:'imageinfo',iiprop:'url|size',iiurlwidth:960};
const pics=j=>(j.query?.pages||[]).sort((a,b)=>(a.index||0)-(b.index||0)).filter(p=>p.imageinfo?.[0]?.thumburl&&!NOPE.test(p.title)&&p.imageinfo[0].width>=640&&p.imageinfo[0].width/p.imageinfo[0].height>1.15&&p.imageinfo[0].width/p.imageinfo[0].height<2.6).map(p=>({t:p.title,src:p.imageinfo[0].thumburl,page:link(p.title)}));
const article=(t,h='en.wikipedia.org')=>api(h,{action:'query',redirects:1,titles:t,generator:'images',gimlimit:50,...info}).then(pics).catch(()=>[]);
const commons=q=>api('commons.wikimedia.org',{action:'query',generator:'search',gsrnamespace:6,gsrlimit:30,gsrsearch:q+' filetype:bitmap',...info}).then(pics).catch(()=>[]);
const outside=l=>l.filter(p=>!INT.test(p.t)&&!REAR.test(p.t));
const bare=t=>t.replace(/\s*\(.*?\)/g,'');

const KEY='photos-v5',mem={},wait={};let batch=[],timer=null;
try{Object.assign(mem,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const done=(t,v)=>{if(v||!shut)mem[t]=v;(wait[t]||[]).forEach(f=>f(v));delete wait[t];try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(Object.entries(mem).filter(([,v])=>v))))}catch{}};
async function hunt(t,skip){
  const b=bare(t),s=strict(b),l=loose(b),ok=p=>p&&p.src!==skip;
  let p=outside(await article(t)).find(x=>has(x.t,l)&&ok(x));
  for(const h of ['en','fr','de']){if(p)break;const j=await api(h+'.wikipedia.org',{action:'query',generator:'search',gsrsearch:b,gsrlimit:6,prop:'pageimages',piprop:'thumbnail|name',pithumbsize:960}).catch(()=>null);
    const g=(j?.query?.pages||[]).sort((x,y)=>x.index-y.index).find(x=>x.thumbnail&&has(x.title,l)&&!NOPE.test(x.pageimage)&&x.thumbnail.width>x.thumbnail.height&&x.thumbnail.source!==skip);if(g)p={src:g.thumbnail.source,page:link(':'+g.pageimage)}}
  if(!p){const c=outside(await commons(b)).filter(ok);p=c.find(x=>has(x.t,s))||c.find(x=>has(x.t,l))}
  if(!p&&l.join()!==s.join())p=outside(await commons(l.join(' '))).filter(ok).find(x=>has(x.t,l));
  return p?{src:p.src,page:p.page}:null}
async function flush(){timer=null;const ts=batch.splice(0,50);if(batch.length)timer=setTimeout(flush,50);
  let q=null;try{q=(await api('en.wikipedia.org',{action:'query',redirects:1,prop:'pageimages',piprop:'thumbnail|name',pithumbsize:960,pilimit:50,titles:ts.join('|')})).query}catch{}
  const map=Object.fromEntries([...(q?.normalized||[]),...(q?.redirects||[])].map(r=>[r.from,r.to]));
  for(const t of ts){let u=t,n=0;while(map[u]&&n++<5)u=map[u];const p=q?.pages.find(p=>p.title===u);
    if(p?.thumbnail&&!NOPE.test(p.pageimage||'')&&p.thumbnail.width>p.thumbnail.height)done(t,{src:p.thumbnail.source,page:link(':'+p.pageimage)});
    else hunt(t).then(v=>done(t,v),()=>done(t,null))}}
const find=t=>mem[t]!==undefined?Promise.resolve(mem[t]):new Promise(f=>{if(!wait[t]){wait[t]=[];batch.push(t);timer=timer||setTimeout(flush,40)}wait[t].push(f)});
const size=(s,w)=>w===500?s.replace(/\/960px-/,'/500px-'):s;
// Renvoie undefined pendant le chargement, null si aucune photo n'existe, sinon l'image déjà chargée
export function usePhoto(title,w=960){
  const [v,set]=useState();
  useEffect(()=>{let on=true;set(undefined);(async()=>{
    let p=await find(title);
    for(let k=0;k<2&&p&&on;k++){try{const s=size(p.src,500),big=w>500&&s!==p.src;const src=await load(s).catch(()=>load(p.src));if(!on)return;set({...p,src});if(big&&src!==p.src)load(p.src).then(x=>on&&set({...p,src:x})).catch(()=>{});return}catch{const n=await hunt(title,p.src).catch(()=>null);done(title,n);p=n}}
    if(on)set(null)})().catch(()=>on&&set(null));return()=>{on=false}},[title,w]);
  return v}
export const preload=ts=>ts.forEach(t=>find(t).then(p=>p&&load(size(p.src,500))).catch(()=>{}));

const gal={};
export async function angles(t,cb){
  if(gal[t])return cb(gal[t],true);
  const b=bare(t),l=loose(b),seen=new Set(),n={},out=[];
  const add=(list,sure)=>{for(const p of list){const k=plain(p.t);if(seen.has(k)||(!sure&&!has(p.t,l)))continue;if(sure&&!has(p.t,l.slice(-1)))continue;seen.add(k);
      const [o,label]=INT.test(p.t)?[4,'Intérieur']:REAR.test(p.t)?[3,'Arrière']:SIDE.test(p.t)?[2,'Côté']:FRONT.test(p.t)?[0,'Avant']:[1,'Extérieur'];
      if((n[o]=(n[o]||0)+1)>3)continue;out.push({...p,o,label})}out.sort((a,b)=>a.o-b.o);cb([...out],false)};
  add(await article(t),true);
  for(const q of [b,b+' rear',b+' interior',b+' side'])add(await commons(q));
  gal[t]=[...out];cb(gal[t],true)}
export {load};

// Repère à l'avance l'adresse des photos de tout le catalogue (5 requêtes pour 225 voitures)
export const rechauffe=ts=>[...new Set(ts)].forEach(t=>find(t).catch(()=>{}));
