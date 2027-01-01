import React,{useState,useEffect,useLayoutEffect,useMemo,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {motion,AnimatePresence,MotionConfig,LayoutGroup,animate,useMotionValue,useReducedMotion} from 'motion/react';
import '@fontsource/barlow/latin-400.css';import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './polices.css';
import {CARS,OFFRES,REGIONS} from './data.js';
import {LOGOS as SRC,TEINTES,SOMBRES} from './logos.js';
import {usePhoto,angles,preload,load,useBlocked,rechauffe} from './photos.js';
import {aides,VILLES} from './aides.js';
import {eur,conso,pacTxt,cv,carteGrise,assurance,PROFILS,eligible,prime,credit,loa,lld,offre,primeEtat,montage,energie} from './calc.js';
import {versions} from './versions.js';
import {Base} from './base.jsx';
import './style.css';

const LOGOS=SRC,sombre=b=>SOMBRES.includes(b)?'sombre':/Hyundai|Denza/.test(b)?'terne':'';
const BRANDS=Object.keys(LOGOS).sort((a,b)=>a==='Xiaomi'?1:b==='Xiaomi'?-1:a.localeCompare(b));
const soft={type:'spring',stiffness:210,damping:28},snap={type:'spring',stiffness:380,damping:34};
const DEP={'Île-de-France':75,'Auvergne-Rhône-Alpes':69,'Bourgogne-Franche-Comté':21,'Bretagne':35,'Centre-Val de Loire':45,'Corse':'2A','Grand Est':67,'Hauts-de-France':59,'Normandie':76,'Nouvelle-Aquitaine':33,'Occitanie':31,'Pays de la Loire':44,'Provence-Alpes-Côte d’Azur':13,'Guadeloupe':971,'Guyane':973,'La Réunion':974,'Martinique':972,'Mayotte':976};

function Num({v,suffix=' €'}){const ref=useRef(),prev=useRef(v),still=useReducedMotion();
  useEffect(()=>{const w=x=>{if(ref.current)ref.current.textContent=Math.round(x).toLocaleString('fr-FR')+suffix};
    if(still){w(v);return}const a=animate(prev.current,v,{duration:.55,ease:[.2,.8,.2,1],onUpdate:x=>{prev.current=x;w(x)}});return()=>a.stop()},[v,suffix]);
  return <span ref={ref}>{Math.round(v).toLocaleString('fr-FR')+suffix}</span>}

function Photo({car,credit:cr,w}){const p=usePhoto(car.wiki,w);
  return <div className="photo"><Base car={car}/>
    <AnimatePresence initial={false}>{p&&<motion.img key={p.page} className="shot" src={p.src} draggable="false" alt={`${car.marque} ${car.modele}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.5}}/>}</AnimatePresence>
    {cr&&(p?<a href={p.page} target="_blank" rel="noreferrer">Auteur et licence</a>:<span className="ill">Illustration</span>)}</div>}

const Plate=({car,region})=><div className="plate"><i>F</i><b>{car.modele}</b><i>{DEP[region]}</i></div>;
const Seg=({id,opts,val,set})=><div className="seg" role="group">{opts.map(([k,l])=><button key={k} aria-pressed={k===val} onClick={()=>set(k)}>{k===val&&<motion.span layoutId={'seg'+id} className="pill" transition={snap}/>}<em>{l}</em></button>)}</div>;
const Range=({label,value,val,value2,...r})=><label className="range"><span>{label}<b>{value}</b></span><input type="range" aria-label={label} {...r} {...(val!=null?{value:val}:{})} style={{'--v':((val??r.defaultValue??0)-r.min)/(r.max-r.min)}}/></label>;

/* Carrousel : une voiture au centre, ses voisines en retrait. Glisser, flèches ou clavier. */
function Stage({list,i,setI}){
  const box=useRef(),[w,setW]=useState(900),[vh,setVh]=useState(innerHeight),x=useMotionValue(0);
  useEffect(()=>{const f=()=>setVh(innerHeight);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);
  useEffect(()=>{const r=new ResizeObserver(e=>setW(e[0].contentRect.width));r.observe(box.current);return()=>r.disconnect()},[]);
  const sw=Math.max(280,Math.min(w*.84,820,vh*.76)),step=sw*.83;
  const move=d=>setI(Math.max(0,Math.min(list.length-1,i+d)));
  useEffect(()=>{const k=e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)});
  return <div className="stage" ref={box} style={{height:sw*.58}}>
    <motion.div className="track" style={{x}} onPan={(e,g)=>x.set(g.offset.x*((i===0&&g.offset.x>0)||(i===list.length-1&&g.offset.x<0)?.25:1))}
      onPanEnd={(e,g)=>{const n=Math.round((g.offset.x+g.velocity.x*.18)/step);move(n?-Math.sign(n)*Math.min(3,Math.abs(n)):0);animate(x,0,soft)}}>
      {list.map((c,k)=>{const d=k-i;return Math.abs(d)>2?null:<motion.div key={c.id} className="slide" style={{width:sw,height:sw*.56,marginLeft:-sw/2,zIndex:5-Math.abs(d)}}
        initial={{x:d*step+Math.sign(d||1)*160,opacity:0,scale:.7}} animate={{x:d*step,scale:d?.7:1,opacity:d?(Math.abs(d)>1?0:.45):1}} transition={soft}
        onTap={()=>d&&setI(k)}><Photo car={c} credit={!d}/></motion.div>})}
    </motion.div>
    <button className="arr l" disabled={!i} onClick={()=>move(-1)} aria-label="Modèle précédent">‹</button><button className="arr r" disabled={i===list.length-1} onClick={()=>move(1)} aria-label="Modèle suivant">›</button>
  </div>}

const ROUTE=[['Lille',225],['Lyon',465],['Marseille',775]];
function Road({km}){const max=950;return <div className="road"><div className="line"><motion.span animate={{width:`${Math.min(100,km/max*100)}%`}} initial={{width:0}} transition={soft}/>
  {ROUTE.map(([n,d])=><i key={n} className={km>=d?'ok':''} style={{left:`${d/max*100}%`}}><small>{n}</small></i>)}</div><p>Distances depuis Paris, par la route (approximatives). En hiver ou sur autoroute, compte nettement moins que le chiffre WLTP.</p></div>}

function Versions({vs,c,choose,sel,toggle}){const m=Math.max(...vs.map(v=>v.auto||0),1);
  return <div className="vt"><table><thead><tr><th>Version</th><th>Prix</th><th>Autonomie</th><th className="o">Batterie</th><th className="o">Puissance</th><th/></tr></thead><tbody>{vs.map(v=><tr key={v.vid} className={v.vid===c.vid?'on':''} onClick={()=>choose(v.i)}>
    <td><button aria-pressed={v.vid===c.vid} onClick={e=>{e.stopPropagation();choose(v.i)}}>{v.nom}</button>{v.q4&&<small>4 roues motrices</small>}</td><td>{eur(v.prix)}</td><td>{v.auto?`${v.auto} km`:'Non publiée'}<i><u style={{width:`${(v.auto||0)/m*100}%`}}/></i></td><td className="o">{v.kwh?String(v.kwh).replace('.',',')+' kWh':'–'}</td><td className="o">{v.ch?v.ch+' ch':'–'}</td>
    <td><button className="txt" disabled={!sel.includes(v.vid)&&sel.length>3} onClick={e=>{e.stopPropagation();toggle(v.vid)}}>{sel.includes(v.vid)?'Retirer':'Comparer'}</button></td></tr>)}</tbody></table><p className="say">Choisis une version : le prix, le loyer, les frais et la prime se recalculent. Les finitions d’une même batterie peuvent perdre quelques kilomètres selon les jantes.</p></div>}

function Panel({tab,c,p,up,vs,choose,sel,toggle}){
  const [mode,setMode]=useState('Achat');
  if(tab==='versions')return <Versions vs={vs} c={c} choose={choose} sel={sel} toggle={toggle}/>;
  if(tab==='voiture')return <div>{c.type==='Électrique'&&c.auto?<Road km={c.auto}/>:null}
    <dl><div><dt>Énergie</dt><dd>{c.type}</dd></div><div><dt>Batterie</dt><dd>{c.kwh?String(c.kwh).replace('.',',')+' kWh':'Non relevée'}</dd></div><div><dt>Puissance</dt><dd>{c.ch?c.ch+' ch':'Non relevée'}</dd></div>{c.dc&&<div><dt>Recharge rapide</dt><dd>jusqu’à {c.dc} kW</dd></div>}{c.acc&&<div><dt>0 à 100 km/h</dt><dd>{String(c.acc).replace('.',',')} s</dd></div>}{c.type==='Électrique'&&<div><dt>Transmission</dt><dd>{c.q4?'4 roues motrices':'2 roues motrices'}</dd></div>}<div><dt>{c.type==='Hybride'?'Consommation':'Efficience'}</dt><dd>{c.conso?`${c.conso} l/100 km`:conso(c)?`${conso(c).toFixed(1).replace('.',',')} kWh/100 km`:'Non relevée'}</dd></div>
    <div><dt>Pompe à chaleur</dt><dd>{pacTxt(c.pac)}</dd></div></dl></div>;
  if(tab==='payer'){const l=loa(c,p),d=lld(c),t=montage(c,p),R=(k,label,max,step,fmt)=><Range label={label} value={fmt(p[k])} min="0" max={max} step={step} val={p[k]} onChange={e=>up({[k]:+e.target.value})}/>;
    const mens=mode==='Achat'?t.mens:mode==='LOA'?l.loyer:d?.loyer,en=energie(c,p),as=assurance(c)/12;
    const parts=[['prime','Prime CEE',t.prime],['local','Aide locale',t.local],['reprise','Reprise',t.reprise],['apport','Ton apport',t.apport],['emprunt','À crédit',t.emprunt]].filter(x=>x[2]>0);
    return <div className="pay"><Seg id="pay" val={mode} set={setMode} opts={[['Achat','Acheter'],['LOA','LOA'],['LLD','LLD']]}/>
      {mens!=null?<p className="big"><Num v={mens}/><small> par mois</small></p>:<p className="big none">Pas d’offre LLD relevée pour cette version</p>}
      {mode==='Achat'&&<><p className="say">{t.emprunt>0?`${eur(t.emprunt)} empruntés sur ${p.mois} mois. Le crédit te coûte ${eur(t.interets)} d’intérêts.`:'Pas besoin de crédit : tout est payé au départ.'}</p>
        <div className="mix" role="img" aria-label={parts.map(x=>`${x[1]} ${eur(x[2])}`).join(', ')}>{parts.map(([k,n,v])=><motion.i key={k} className={k} animate={{flexGrow:v}} initial={false} transition={soft} title={`${n} : ${eur(v)}`}/>)}</div>
        <table className="fact"><tbody><tr><th>Voiture, {c.nom||c.version}</th><td>{eur(t.prix)}</td></tr><tr><th>Carte grise estimée</th><td>+ {eur(t.cg)}</td></tr>{parts.filter(x=>x[0]!=='emprunt').map(([k,n,v])=><tr key={k}><th><i className={k}/>{n}</th><td>− {eur(v)}</td></tr>)}<tr className="tot"><th><i className="emprunt"/>Reste à crédit</th><td>{eur(t.emprunt)}</td></tr><tr className="tot"><th>Total sorti de ta poche, reprise à part</th><td>{eur(t.poche)}</td></tr></tbody></table></>}
      {mode==='LOA'&&<p className="say">{l.reel?`Offre constructeur relevée le 8 novembre 2026, montants fixes : premier loyer ${eur(l.premier)}, ${l.mois} mois. Pour la garder ensuite : ${l.rachat?eur(l.rachat):'montant non publié'}.`:`Simulation, pas une offre : ${eur(l.premier)} au départ${prime(c,p)?`, plus la prime de ${eur(prime(c,p))}`:''}, puis ${l.mois} mois. Pour la garder ensuite : ${eur(l.rachat)} (${p.vr} % du prix, hypothèse). Carte grise en plus.`}</p>}
      {mode==='LLD'&&<p className="say">{d?`Offre relevée le 8 novembre 2026 : premier loyer ${eur(d.premier)} sans prime, ${d.mois} mois, ${d.km.toLocaleString('fr-FR')} km.${d.avecPrime!=null?` Premier loyer réparti et prime maximale comprise : ${d.avecPrime} € par mois.`:''}${d.note?` ${d.note}.`:''}`:'Regarde une autre version, ou passe en LOA simulée.'}</p>}
      {mens!=null&&<div className="reel"><p>Vrai coût par mois, avec assurance et {c.type==='Électrique'?'recharge':'énergie'}</p><b><Num v={mens+en+as}/></b><small>{eur(mens)} de {mode==='Achat'?'crédit':'loyer'}, {eur(as)} d’assurance, {eur(en)} {c.type==='Électrique'?'de recharge à la maison':'d’énergie'}</small></div>}
      <div className="two">{!(mode==='LOA'&&l.reel)&&mode!=='LLD'&&<>{R('apport','Je paie au départ',40000,500,eur)}{R('reprise','Reprise de mon ancienne voiture',25000,250,eur)}
        <Range label={mode==='Achat'?'Durée du crédit':'Durée de la LOA'} value={(mode==='LOA'?Math.min(p.mois,60):p.mois)+' mois'} min="12" max={mode==='Achat'?84:60} step="12" val={mode==='LOA'?Math.min(p.mois,60):p.mois} onChange={e=>{const m=+e.target.value;up({mois:m,vr:{12:65,24:55,36:50,48:40}[m]||35})}}/>{R('taux','Taux du crédit',12,.1,x=>String(x).replace('.',',')+' %')}
        {mode==='Achat'&&c.type==='Électrique'&&R('local','Aide de ma ville ou région',6000,250,eur)}{mode==='LOA'&&<Range label="Rachat final" value={p.vr+' % du prix'} min="20" max="70" step="5" val={p.vr} onChange={e=>up({vr:+e.target.value})}/>}</>}
        {R('kman','Je roule par an',40000,1000,x=>x.toLocaleString('fr-FR')+' km')}</div>
      {!(mode==='LOA'&&l.reel)&&mode!=='LLD'&&primeEtat(c)==='oui'&&<div className="pc"><p>Prime CEE, selon le revenu par part de ton foyer</p><Seg id="pcee" val={p.profil} set={k=>up({profil:k})} opts={[['d13','≤ 11 250 €'],['d45','≤ 16 880 €'],['autre','Au-dessus'],['aucune','Sans prime']]}/><label className="chk"><input type="checkbox" checked={p.eu} onChange={e=>up({eu:e.target.checked})}/>Voiture et batterie européennes (au moins 1 200 € de plus)</label></div>}
      {primeEtat(c)==='verif'&&<p className="say">Prime CEE non déduite : le score environnemental de cette marque est à vérifier.</p>}
      <p className="say">Le taux et la prime dépendent de ta banque et du vendeur. Un crédit t’engage : demande une offre écrite avant de signer.</p></div>}
  if(tab==='frais')return <div><label className="sel">Ta région<select value={p.region} onChange={e=>up({region:e.target.value})}>{Object.keys(REGIONS).map(r=><option key={r}>{r}</option>)}</select></label>
    <dl><div><dt>Carte grise</dt><dd className="mid"><Num v={carteGrise(c,p.region)}/></dd><p>Estimation pour {cv(c)} CV fiscaux supposés, hors malus.</p></div><div><dt>Assurance par an</dt><dd className="mid"><Num v={assurance(c)}/></dd><p>Ordre de grandeur. Ton âge et ton bonus changent tout.</p></div></dl></div>;
  return <div className="pay">{eligible(c)?<><p className="say">Combien gagne ton foyer ? Le décile dépend du revenu fiscal de référence par part.</p><Seg id="cee" val={p.profil} set={k=>up({profil:k})} opts={Object.entries(PROFILS).map(([k,[l]])=>[k,l])}/>
    <p className="big"><Num v={prime(c,p)}/></p><p className="say">Montant indicatif : chaque vendeur fixe le sien. {{aucune:'Choisis ta tranche pour la déduire des calculs.',d13:'Jusqu’à 11 250 € par part.',d45:'De 11 251 à 16 880 € par part.',autre:'Au-delà de 16 880 € par part.'}[p.profil]}</p></>:<p className="big none">{primeEtat(c)==='verif'?'Prime à vérifier':'Pas de prime pour cette version'}</p>}{primeEtat(c)==='verif'&&<p className="say">Cette marque produit surtout en Chine, et le score environnemental peut bloquer la prime. Je ne la déduis donc pas des calculs.</p>}
    <p className="say">La prime vise une électrique neuve à 47 000 € maximum, de moins de 2 400 kg, avec un score environnemental d’au moins 60. L’achat doit être gardé 2 ans, la location durer 2 ans. Le score de ce modèle est à vérifier. Demande la prime au vendeur, avec ton avis d’impôt. <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39188" target="_blank" rel="noreferrer">Règles officielles</a></p></div>}

function Around({c,close}){const [g,setG]=useState(),[i,setI]=useState(0),from=useRef(0);
  useEffect(()=>{let on=true;angles(c.wiki,(x,end)=>{if(on&&(x.length||end))setG(o=>{if(!o&&x[0])load(x[0].src).catch(()=>{});return x})}).catch(()=>on&&setG(o=>o||[]));return()=>{on=false}},[c.wiki]);
  useEffect(()=>{const k=e=>{if(!g)return;if(e.key==='ArrowRight'){e.stopImmediatePropagation();setI(x=>Math.min(g.length-1,x+1))}if(e.key==='ArrowLeft'){e.stopImmediatePropagation();setI(x=>Math.max(0,x-1))}if(e.key==='Escape')close()};addEventListener('keydown',k,true);return()=>removeEventListener('keydown',k,true)},[g]);
  const now=g?.[i];
  return <motion.div className="around" role="dialog" aria-label={`${c.marque} ${c.modele}, autres angles`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><header><h2>{c.marque} {c.modele}</h2><button className="main" autoFocus onClick={close}>Fermer</button></header>
    <motion.div className="turn" onPanStart={()=>{from.current=i}} onPan={(e,p)=>g?.length&&setI(Math.max(0,Math.min(g.length-1,from.current-Math.round(p.offset.x/90))))}>
      {g?.map((x,k)=><motion.img key={x.src} src={x.src} draggable="false" alt={k===i?x.label:''} initial={false} animate={{opacity:k===i?1:0,scale:k===i?1:1.04}} transition={{duration:.35}}/>)}
      {!g&&<p>Recherche des photos…</p>}{g&&!g.length&&<p>Pas d’autre photo libre trouvée pour ce modèle.</p>}{now&&<a href={now.page} target="_blank" rel="noreferrer">Auteur et licence</a>}</motion.div>
    {g?.length>0&&<><div className="dots">{g.map((x,k)=><button key={x.src} aria-pressed={k===i} onClick={()=>setI(k)}>{x.label}</button>)}</div><p className="say">Glisse sur l’image pour changer d’angle. La couleur et la finition peuvent varier d’une photo à l’autre.</p></>}</motion.div>}

const TABS=[['voiture','La voiture'],['versions','Versions'],['payer','La payer'],['frais','Les frais'],['prime','La prime']];
const F0={type:'',budget:0,loyer:0,rachat:0,auto:0,pac:false,cee:false,offre:false};

function Home({go,count,from}){const [h,setH]=useState(null),box=useRef(),still=useReducedMotion();
  // Retour : la caméra recule depuis le logo qu'on vient de quitter
  useLayoutEffect(()=>{const l=from&&box.current.querySelector(`[data-b="${from}"] img`);if(!l||still)return;const o=box.current.getBoundingClientRect(),r=l.getBoundingClientRect();
    box.current.style.transformOrigin=`${r.left+r.width/2-o.left}px ${r.top+r.height/2-o.top}px`;const a=animate(box.current,{scale:[7,1],opacity:[0,1]},{duration:.75,ease:[.16,1,.3,1]});return()=>a.stop()},[]);
  return <div className="home" ref={box}><div className="title"><AnimatePresence mode="popLayout" initial={false}><motion.h1 key={h||'x'} initial={{scale:.45,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:2.1,opacity:0}} transition={{duration:.34,ease:[.2,.8,.2,1]}}>{h||'Quelle marque te tente ?'}</motion.h1></AnimatePresence>
    <p>{h?(h==='Xiaomi'?'Pas encore vendue en France':`${count(h)} modèle${count(h)>1?'s':''} électrique${count(h)>1?'s':''} ou hybride${count(h)>1?'s':''}`):'Choisis un logo pour ouvrir son garage.'}</p></div>
    <div className={'wall'+(h?' hov':'')} onMouseLeave={()=>setH(null)}>{BRANDS.map(b=><LogoBtn key={b} b={b} off={!count(b)} on={h===b} hover={()=>{setH(b);preload(CARS.filter(c=>c.marque===b).sort((x,y)=>(x.prix||0)-(y.prix||0)).slice(0,2).map(c=>c.wiki))}} go={e=>go(b,e.currentTarget)}/>)}</div></div>}
function LogoBtn({b,off,on,hover,go}){const x=useMotionValue(0),y=useMotionValue(0);
  const mv=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.22);y.set((e.clientY-r.top-r.height/2)*.22)};
  return <button data-b={b} disabled={off} className={on?'on':''} aria-label={b} onPointerMove={mv} onPointerEnter={hover} onFocus={hover} onPointerLeave={()=>{animate(x,0,snap);animate(y,0,snap)}} onClick={go}>
    <motion.span style={{x,y}} animate={{scale:on?1.22:1}} transition={snap}><img className={sombre(b)} src={LOGOS[b]} alt=""/></motion.span></button>}

function Garage({brand,list,start,startV,p,up,sel,toggle,clear}){
  const s=Math.max(0,list.findIndex(c=>c.id===start)),[i,setI]=useState(s),[tab,setTab]=useState('voiture'),[around,setAround]=useState(false),dir=useRef(1),[vi,setVi]=useState(startV?{[start]:startV}:{});
  const idx=Math.min(i,Math.max(0,list.length-1)),base=list[idx],vs=useMemo(()=>base?versions(base):[],[base]),c=vs[vi[base?.id]||0]||vs[0],choose=k=>setVi(s=>({...s,[base.id]:k}));
  const tabs=vs.length>1?TABS:TABS.filter(t=>t[0]!=='versions'),tb=tabs.some(t=>t[0]===tab)?tab:'voiture';
  const chips=vs.filter((v,k)=>vs.findIndex(w=>w.auto===v.auto&&w.kwh===v.kwh&&w.ch===v.ch)===k);
  useEffect(()=>{preload([idx-1,idx+1,idx+2].map(k=>list[k]?.wiki).filter(Boolean))},[idx,brand]);
  const pick=k=>{dir.current=TABS.findIndex(t=>t[0]===k)>TABS.findIndex(t=>t[0]===tb)?1:-1;setTab(k)};
  if(!c)return <div className="empty"><h2>Aucun modèle {brand} avec ces filtres</h2><button className="main" onClick={clear}>Effacer les filtres</button></div>;
  return <><Stage list={list} i={idx} setI={setI}/>
    <div className="who"><AnimatePresence mode="wait" initial={false}><motion.div key={c.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.17}}><Plate car={c} region={p.region}/></motion.div></AnimatePresence>{vs.length>1&&<p className="vn">{c.nom}</p>}
      {c.avenir?<p className="price">Pas encore vendue en France</p>:<>{chips.length>1&&<div className="chips" role="group" aria-label="Version">{chips.map(v=>{const on=v.auto===c.auto&&v.kwh===c.kwh&&v.ch===c.ch;return <button key={v.vid} aria-pressed={on} onClick={()=>!on&&choose(v.i)}>{on&&<motion.span layoutId="chip" className="fond" transition={snap}/>}<b>{v.auto?v.auto+' km':v.nom}</b><small>{v.kwh?String(v.kwh).replace('.',',')+' kWh':v.ch?v.ch+' ch':v.nom}{v.q4?', 4x4':''}</small></button>})}</div>}
        <p className="price">{vs.length>1?'':'dès '}<Num v={c.prix}/>{c.auto?<span><Num v={c.auto} suffix=" km"/>{c.type==='Électrique'?'':' en électrique'}</span>:null}</p>
        <div className="acts"><button className="main" aria-pressed={sel.includes(c.vid)} disabled={!sel.includes(c.vid)&&sel.length>3} onClick={()=>toggle(c.vid)}>{sel.includes(c.vid)?'Retirer du comparatif':'Comparer'}</button><button className="tour" onClick={()=>setAround(true)}>Voir sous d’autres angles</button></div></>}
      {c.avenir&&<button className="tour" onClick={()=>setAround(true)}>Voir sous d’autres angles</button>}
      {list.length>1&&<small>{idx+1} sur {list.length}</small>}</div><AnimatePresence>{around&&<Around key="ar" c={c} close={()=>setAround(false)}/>}</AnimatePresence>
    {c.avenir?<div className="panel solo"><p className="say">Xiaomi prévoit de lancer ses voitures en Europe en 2027, en commençant par l’Allemagne au troisième trimestre. Aucune date ni aucun prix n’est confirmé pour la France.</p></div>:
    <div className="panel"><Seg id="tab" val={tb} set={pick} opts={tabs}/>
      <AnimatePresence mode="wait" initial={false} custom={dir.current}><motion.div key={tb} className="in" custom={dir.current} variants={{a:d=>({opacity:0,x:d*36}),b:{opacity:1,x:0},c:d=>({opacity:0,x:d*-36})}} initial="a" animate="b" exit="c" transition={{duration:.2}}><Panel tab={tb} c={c} p={p} up={up} vs={vs} choose={choose} sel={sel} toggle={toggle}/></motion.div></AnimatePresence></div>}</>}

const ALLV=CARS.flatMap(versions);
function Compare({sel,p,toggle,home}){const cs=sel.map(id=>ALLV.find(c=>c.vid===id)).filter(Boolean);
  const best=(fn,min=true)=>{const v=cs.map(fn).filter(x=>x!=null);return v.length>1?(min?Math.min(...v):Math.max(...v)):null};
  const R=[['Prix',c=>c.prix,eur,true],['Autonomie électrique',c=>c.type==='Hybride'?null:c.auto,x=>x+' km',false],['Batterie en kWh',c=>c.kwh,x=>String(x).replace('.',',')+' kWh',false],['Puissance',c=>c.ch,x=>x+' ch',false],['Loyer LOA par mois',c=>loa(c,p).loyer,eur,true],['Rachat après la LOA',c=>loa(c,p).rachat,eur,true],['Crédit par mois',c=>credit(c,p),eur,true],['Prime CEE estimée',c=>prime(c,p),eur,false],['Carte grise',c=>carteGrise(c,p.region),eur,true],['Assurance par an',c=>assurance(c),eur,true]];
  if(!cs.length)return <div className="empty"><h2>Ton comparatif est vide</h2><p>Ouvre une marque et ajoute jusqu’à 4 voitures.</p><button className="main" onClick={home}>Choisir une marque</button></div>;
  return <div className="cmp"><h2>Côte à côte</h2><div className="cols" style={{'--n':cs.length}}><AnimatePresence mode="popLayout">{cs.map(c=><motion.article layout key={c.vid} initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.9}} transition={soft}>
    <Photo car={c} credit/><h3>{c.marque} {c.modele}</h3><p className="vn">{c.n>1?c.nom:c.version}</p>{R.map(([l,fn,fmt,min])=>{const v=fn(c),b=best(fn,min),all=cs.map(fn).filter(x=>x!=null),m=Math.max(...all,1);return <div className="row" key={l}><span>{l}</span><b className={v!=null&&v===b&&new Set(all).size>1?'win':''}>{v!=null?fmt(v):'Non publié'}</b><i><motion.u initial={{width:0}} animate={{width:`${v!=null?v/m*100:0}%`}} transition={soft}/></i></div>})}
    <div className="row"><span>Pompe à chaleur</span><b>{pacTxt(c.pac)}</b></div><button className="txt" onClick={()=>toggle(c.vid)}>Retirer</button></motion.article>)}</AnimatePresence></div><p className="say">En bleu, la meilleure valeur. Les loyers sont simulés, sauf offre relevée (Tesla Model 3 et Model Y).</p></div>}

function Tile({c,open,note,l}){const r=useRef(),[v,setV]=useState(false);useEffect(()=>{const o=new IntersectionObserver(e=>e[0].isIntersecting&&setV(true),{rootMargin:'300px'});o.observe(r.current);return()=>o.disconnect()},[]);
  return <button ref={r} className="tile" onClick={open}>{v?<Photo car={c} w={500}/>:<div className="photo"><Base car={c}/></div>}<b>{c.marque} {c.modele}</b>{c.n>1&&<small>{c.nom}</small>}<span>{c.avenir?'Pas encore vendue en France':`${eur(c.prix)}${c.auto?`, ${c.auto} km${c.type==='Électrique'?'':' en électrique'}`:''}`}</span>{note?<em>{note}</em>:l<9e8?<em>{eur(l)} par mois en LOA{loa(c,{apport:0,taux:0,mois:36,vr:50,profil:'aucune'}).reel?'':' simulée'}</em>:null}</button>}

const YN=({label,v,set})=><div className="yn"><span>{label}</span><Seg id={label} val={v?1:0} set={k=>set(!!k)} opts={[[1,'Oui'],[0,'Non']]}/></div>;

/* Trouver : tes critères d'un côté, les voitures qui se rangent en direct de l'autre */
const TRI={prix:['Prix',(a,b)=>a.prix-b.prix],loyer:['Loyer',(a,b)=>a._l-b._l],auto:['Autonomie',(a,b)=>(b.type==='Électrique'?b.auto||0:0)-(a.type==='Électrique'?a.auto||0:0)],rapport:['Km par euro',(a,b)=>(b.type==='Électrique'?(b.auto||0)/b.prix:0)-(a.type==='Électrique'?(a.auto||0)/a.prix:0)]};
// Une entrée par version connue : le prix et l'autonomie comparés viennent toujours de la même voiture
const choisir=(c,f,p)=>versions(c).map(v=>({...v,_l:loa(v,p).loyer,_e:ecarts(v,f,p)})).sort((a,b)=>a._e.length-b._e.length||(a._e[0]?.[0]||0)-(b._e[0]?.[0]||0)||a.prix-b.prix)[0];
const ecarts=(c,f,p)=>{const l=loa(c,p),e=[],km=c.type==='Électrique'?c.auto||0:0;
  if(f.budget&&c.prix>f.budget)e.push([(c.prix-f.budget)/f.budget,`${eur(c.prix-f.budget)} au-dessus du prix`]);
  if(f.loyer&&l.loyer>f.loyer)e.push([(l.loyer-f.loyer)/f.loyer,`${eur(l.loyer-f.loyer)} de plus par mois`]);
  if(f.rachat&&(l.rachat==null||l.rachat>f.rachat))e.push([l.rachat==null?9:(l.rachat-f.rachat)/f.rachat,`rachat ${eur((l.rachat||0)-f.rachat)} trop haut`]);
  if(f.auto&&km<f.auto)e.push([(f.auto-km)/f.auto,`${f.auto-km} km de moins`]);
  if((f.type&&c.type!==f.type)||(f.pac&&c.pac!=='serie')||(f.cee&&!eligible(c))||(f.offre&&!offre(c)))e.push([9,'']);return e};
function Finder({f,uf,reset,p,up,q,setQ,open,compare}){
  const [tri,setTri]=useState('prix'),[n,setN]=useState(24);useEffect(()=>setN(24),[f,q,tri,p]);
  const all=useMemo(()=>CARS.filter(c=>plain(c.marque+' '+c.modele).includes(plain(q))).filter(c=>!c.avenir||q).map(c=>c.avenir?{...c,_l:9e9,_e:Object.values(f).some(Boolean)?[[9,'']]:[]}:choisir(c,f,p)),[f,p,q]);
  const res=all.filter(c=>!c._e.length).sort(TRI[tri][1]),near=res.length<9?all.filter(c=>c._e.length===1&&c._e[0][0]<.15).sort((a,b)=>a._e[0][0]-b._e[0][0]).slice(0,6):[];
  const S=(k,label,max,step,fmt)=><Range label={label} value={f[k]?fmt(f[k]):'Peu importe'} min="0" max={max} step={step} value2={0} val={f[k]} onChange={e=>uf({[k]:+e.target.value})}/>;
  return <div className="find"><section className="crit"><h2>Je cherche</h2>
      <input className="search" aria-label="Rechercher un modèle" placeholder="Marque ou modèle" value={q} onChange={e=>setQ(e.target.value)}/>
      <Seg id="type" val={f.type} set={t=>uf({type:t})} opts={[['','Tout'],['Électrique','Électrique'],['Hybride','Hybride'],['Hybride rechargeable','Rechargeable']]}/>
      {S('budget','Prix maximum',120000,1000,eur)}{S('auto','Autonomie minimum',800,25,x=>x+' km')}{S('loyer','Loyer LOA maximum',1500,10,x=>eur(x)+' par mois')}{S('rachat','Rachat maximum après la LOA',60000,1000,eur)}
      <Range label="Mon apport" value={eur(p.apport)} min="0" max="20000" step="500" val={p.apport} onChange={e=>up({apport:+e.target.value})}/>
      {[['pac','Pompe à chaleur de série'],['cee','Prix compatible avec la prime CEE'],['offre','Avec une vraie offre de loyer']].map(([k,l])=><label key={k} className="chk"><input type="checkbox" checked={f[k]} onChange={e=>uf({[k]:e.target.checked})}/>{l}</label>)}
      <button className="txt" onClick={()=>{reset();setQ('')}}>Tout effacer</button></section>
    <section className="hits"><div className="top"><p className="cnt"><Num v={res.length} suffix=""/> voiture{res.length>1?'s':''}</p><Seg id="tri" val={tri} set={setTri} opts={Object.entries(TRI).map(([k,[l]])=>[k,l])}/></div>
      {res.length>1&&res.length<200&&<button className="tour" onClick={()=>compare(res.filter(c=>!c.avenir).slice(0,4).map(c=>c.vid))}>Comparer les {Math.min(4,res.length)} premières</button>}
      <div className="tiles"><AnimatePresence mode="popLayout" initial={false}>{res.slice(0,n).map(c=><motion.div layout key={c.id} initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.85}} transition={{duration:.35,ease:[.2,.8,.2,1]}}><Tile c={c} l={c._l} open={()=>open(c)}/></motion.div>)}</AnimatePresence></div>
      {res.length>n&&<button className="main more" onClick={()=>setN(n+24)}>Afficher plus de voitures</button>}
      {!res.length&&!near.length&&<p className="say">Aucune voiture ne coche tout. Monte le prix ou baisse l’autonomie.</p>}
      {near.length>0&&<><h3 className="nh">Presque dans tes critères</h3><div className="tiles">{near.map(c=><Tile key={c.id} c={c} note={c._e[0][1]} open={()=>open(c)}/>)}</div></>}</section></div>}

/* Mes aides : ta situation donne tes aides, puis les voitures que tu peux payer */
function Aides({m,um,p,up,see}){const a=useMemo(()=>aides({...m,region:p.region}),[m,p.region]);
  useEffect(()=>{up({profil:a.profil})},[a.profil]);
  const q={...p,profil:a.profil},ok=CARS.filter(c=>!c.avenir).map(c=>versions(c).filter(v=>(m.mode==='louer'?loa(v,q).loyer:credit(v,q))<=m.mensuel).sort((a,b)=>(a.auto||0)-(b.auto||0)).pop()).filter(c=>c&&(m.mode==='louer'?loa(c,q).loyer:credit(c,q))<=m.mensuel).sort((x,y)=>(y.auto||0)-(x.auto||0));
  const T={oui:'Oui',verif:'À confirmer',non:'Non'};
  return <div className="aides"><section className="crit"><h2>Ma situation</h2>
      <Range label="Revenu fiscal de référence du foyer" value={eur(m.rfr)} min="0" max="120000" step="500" val={m.rfr} onChange={e=>um({rfr:+e.target.value})}/>
      <Range label="Nombre de parts" value={String(m.parts).replace('.',',')} min="1" max="6" step="0.5" val={m.parts} onChange={e=>um({parts:+e.target.value})}/>
      <p className="hint">Ces deux chiffres sont sur ton avis d’impôt.</p>
      <Range label="Km par an pour le travail" value={m.kmpro.toLocaleString('fr-FR')+' km'} min="0" max="40000" step="1000" val={m.kmpro} onChange={e=>um({kmpro:+e.target.value})}/>
      <YN label="Plus de 10 km en voiture jusqu’au travail ?" v={m.trajet} set={v=>um({trajet:v})}/><YN label="Une vieille voiture à mettre à la casse ?" v={m.casse} set={v=>um({casse:v})}/>
      <label className="sel">Région<select value={p.region} onChange={e=>up({region:e.target.value})}>{Object.keys(REGIONS).map(r=><option key={r}>{r}</option>)}</select></label>
      <label className="sel">Métropole avec une aide connue<select value={m.ville} onChange={e=>um({ville:e.target.value})}>{Object.keys(VILLES).map(v=><option key={v} value={v}>{v||'Aucune de la liste'}</option>)}</select></label>
      <h2>Mon budget</h2><Seg id="mode" val={m.mode} set={k=>um({mode:k})} opts={[['acheter','Acheter à crédit'],['louer','Louer en LOA']]}/>
      <Range label="Je peux mettre au départ" value={eur(p.apport)} min="0" max="20000" step="500" val={p.apport} onChange={e=>up({apport:+e.target.value})}/>
      <Range label="Je peux payer par mois" value={eur(m.mensuel)} min="100" max="1500" step="10" val={m.mensuel} onChange={e=>um({mensuel:+e.target.value})}/></section>
    <section className="hits"><p className="lead">Aides possibles pour une électrique neuve</p><p className="big"><Num v={a.min}/><small className="a">à</small><Num v={a.max}/></p>
      <p className="say">{eur(a.part)} par part, décile {a.d}. Estimation indicative, le vendeur confirme le montant.</p>
      <ul className="list">{a.L.map(x=><motion.li layout key={x.n} className={x.ok}><div><b>{x.n}</b><em>{T[x.ok]}</em></div>{x.max?<strong>{x.min===x.max?eur(x.max):x.min?`${eur(x.min)} à ${eur(x.max)}`:`jusqu’à ${eur(x.max)}`}</strong>:null}<p>{x.txt}</p></motion.li>)}</ul>
      <p className="say">D’autres communes et régions ont leur propre aide : demande à ta mairie. <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39188" target="_blank" rel="noreferrer">Prime CEE</a> et <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39711" target="_blank" rel="noreferrer">leasing social</a> sur Service-Public.</p>
      <h3 className="nh">{ok.length?`${ok.length} voiture${ok.length>1?'s':''} dans ton budget`:'Aucune voiture dans ce budget'}</h3>
      <p className="say">{ok.length?`Prime CEE de base déduite quand la voiture y a droit, sur ${p.mois} mois. Classées par autonomie.`:'Augmente l’apport ou la mensualité, ou passe en location.'}</p>
      <div className="tiles">{ok.slice(0,6).map(c=><Tile key={c.id} c={c} note={`${eur(m.mode==='louer'?loa(c,q).loyer:credit(c,q))} par mois`} open={()=>see(c)}/>)}</div></section></div>}

const THEMES=[['garage','Garage','L’original'],['epure','Épuré','Façon Apple'],['futur','Futur','Tableau de bord'],['nuit','Nuit','Plaque jaune et phares'],['rallye','Rallye','Années 70']];
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

// On avance d'une scène à l'autre : l'ancienne nous dépasse, la nouvelle arrive du fond
const DEPTH={far:v=>v.n==='home'?{opacity:1}:{scale:v.dive?.42:.74,opacity:v.dive?1:0},
  here:v=>({scale:1,opacity:1,transition:{duration:v.dive?1:.6,ease:[.16,1,.3,1]}}),
  past:v=>v.n==='home'?{scale:.5,opacity:0,transition:{duration:.3}}:v.dive?{opacity:0,transition:{duration:0}}:{scale:1.5,opacity:0,transition:{duration:.32,ease:[.5,0,.9,.5]}}};

function App(){
  const [view,setView]=useState({n:'home'}),[sel,setSel]=useState([]),[pick,setPick]=useState(false),[m,setM]=useState({rfr:30000,parts:2,kmpro:5000,trajet:true,casse:false,ville:'',mode:'louer',mensuel:350}),[theme,setT]=useState(()=>{try{return localStorage.getItem('theme')||'garage'}catch{return'garage'}}),[f,setF]=useState(F0),[q,setQ]=useState(''),[about,setAbout]=useState(false);
  const [p,setP]=useState({region:'Île-de-France',apport:5000,taux:5.9,mois:36,vr:50,profil:'autre',eu:false,local:0,reprise:0,kman:12000});
  const um=o=>setM(s=>({...s,...o}));
  useLayoutEffect(()=>{document.documentElement.dataset.theme=theme},[]);
  // Le nouveau thème s'ouvre en cercle depuis le bouton cliqué
  const setTheme=(k,e)=>{const d=()=>{document.documentElement.dataset.theme=k;flushSync(()=>setT(k));try{localStorage.setItem('theme',k)}catch{}};if(!document.startViewTransition||still)return d();
    const r=e.currentTarget.getBoundingClientRect(),h=document.documentElement;h.style.setProperty('--tx',r.left+r.width/2+'px');h.style.setProperty('--ty',r.top+r.height/2+'px');h.classList.add('peint');document.startViewTransition(d).finished.finally(()=>h.classList.remove('peint'))};
  const up=o=>setP(s=>({...s,...o})),uf=o=>setF(s=>({...s,...o})),nf=Object.values(f).filter(Boolean).length;
  const list=useMemo(()=>[...CARS].sort((a,b)=>(a.prix||0)-(b.prix||0)),[]);
  const go=v=>{setView(v);scrollTo({top:0})};
  const cover=useRef(),busy=useRef(false),still=useReducedMotion(),last=useRef(null);
  if(view.b)last.current=view.b;
  // Plongée : zoom dans le logo, la couleur de la marque envahit l'écran, puis s'ouvre sur le garage
  const dive=async(b,btn)=>{if(busy.current)return;const home=btn.closest('.home');if(still)return go({n:'brand',b});busy.current=true;
    const c=cover.current,l=btn.querySelector('img').getBoundingClientRect(),o=home.getBoundingClientRect(),cx=l.left+l.width/2,cy=l.top+l.height/2,R=Math.hypot(innerWidth,innerHeight)/2+20;
    home.style.transformOrigin=`${cx-o.left}px ${cy-o.top}px`;c.style.background=TEINTES[b]==='#17212b'&&/futur|nuit/.test(theme)?getComputedStyle(document.documentElement).getPropertyValue('--bleu'):TEINTES[b];c.style.maskImage=c.style.webkitMaskImage='none';c.style.clipPath='circle(0px at 50% 50%)';c.style.display='block';
    try{animate(c,{clipPath:['circle(0px at 50% 50%)',`circle(${R}px at 50% 50%)`]},{duration:.34,delay:.5,ease:[.5,0,.9,.6]});
      await animate(home,{scale:[1,.94,16],x:[0,0,innerWidth/2-cx],y:[0,0,innerHeight/2-cy]},{duration:.86,times:[0,.2,1],ease:['easeOut',[.7,0,.84,.3]]});
      go({n:'brand',b,dive:true});await new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)));c.style.clipPath='none';
      await animate(0,R,{duration:.62,ease:[.5,0,.2,1],onUpdate:x=>{c.style.maskImage=c.style.webkitMaskImage=`radial-gradient(circle at 50% 50%,transparent ${x}px,#000 ${x+1.5}px)`}});
    }finally{c.style.display='none';busy.current=false}};
  const count=b=>list.filter(c=>c.marque===b).length;
  const toggle=id=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id].slice(0,4));
  const strip=useRef();useEffect(()=>{const e=strip.current?.querySelector('[aria-current=true]');if(e)strip.current.scrollTo({left:e.offsetLeft-strip.current.clientWidth/2+e.clientWidth/2,behavior:'smooth'})},[view]);
  useEffect(()=>{const k=e=>e.key==='Escape'&&(setPick(false),setAbout(false));addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  const blocked=useBlocked(),[tu,setTu]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>rechauffe(list.map(c=>c.wiki)),900);return()=>clearTimeout(t)},[]);
  useEffect(()=>{if(!blocked)return;const t=setTimeout(()=>setTu(true),9000);return()=>clearTimeout(t)},[blocked]);
  return <MotionConfig reducedMotion="user"><LayoutGroup>
    <nav>{view.n==='home'?<a className="accueil" href="https://mrmoreautechno.github.io/">Accueil</a>:<button onClick={()=>go({n:'home'})}>Toutes les marques</button>}
      <div><button aria-current={view.n==='all'} onClick={()=>go({n:'all'})}>Trouver{nf?` (${nf})`:''}</button><button aria-current={view.n==='aides'} onClick={()=>go({n:'aides'})}>Mes aides</button><button aria-current={view.n==='cmp'} onClick={()=>go({n:'cmp'})}>Comparatif{sel.length?` (${sel.length})`:''}</button><button aria-expanded={pick} onClick={()=>setPick(!pick)}>Thème</button></div></nav>
    <AnimatePresence mode="popLayout" initial={false} custom={view}>
      <motion.main key={view.n+(view.b||'')} className={view.n} custom={view} variants={DEPTH} initial="far" animate="here" exit="past">
        {view.n==='home'&&<Home go={dive} count={count} from={last.current}/>}
        {view.n==='brand'&&<><div className="head"><motion.img initial={{scale:4.5,y:190,opacity:0}} animate={{scale:1,y:0,opacity:1}} transition={{type:'spring',stiffness:120,damping:19,delay:view.dive?.12:0}} className={sombre(view.b)} src={LOGOS[view.b]} alt={view.b}/></div>
          <Garage key={view.b+(view.id||'')} brand={view.b} list={list.filter(c=>c.marque===view.b)} start={view.id} startV={view.i} p={p} up={up} sel={sel} toggle={toggle} clear={()=>setF(F0)}/></>}
        {view.n==='all'&&<Finder f={f} uf={uf} reset={()=>setF(F0)} p={p} up={up} q={q} setQ={setQ} open={c=>go({n:'brand',b:c.marque,id:c.id,i:c.i})} compare={x=>{setSel(x);go({n:'cmp'})}}/>}
        {view.n==='aides'&&<Aides m={m} um={um} p={p} up={up} see={c=>go({n:'brand',b:c.marque,id:c.id,i:c.i})}/>}
        {view.n==='cmp'&&<Compare sel={sel} p={p} toggle={toggle} home={()=>go({n:'home'})}/>}
      </motion.main></AnimatePresence>
    {view.n==='brand'&&<div className="strip" ref={strip}>{BRANDS.map(b=><button key={b} aria-label={b} aria-current={b===view.b} onClick={()=>go({n:'brand',b})}><img className={sombre(b)} src={LOGOS[b]} alt=""/></button>)}</div>}
    <AnimatePresence>{blocked&&!tu&&<motion.div className="alerte" role="status" initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} exit={{y:60,opacity:0}}>Les photos ne répondent pas pour le moment : tu vois des illustrations. Vérifie ta connexion, puis recharge la page.</motion.div>}</AnimatePresence>
    <AnimatePresence>{pick&&<motion.div className="themes" role="group" aria-label="Thèmes" initial={{opacity:0,y:-14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-14}} transition={{duration:.22}}>{THEMES.map(([k,l,d])=><button key={k} data-theme={k} aria-pressed={k===theme} onClick={e=>setTheme(k,e)}><i>Aa</i><b>{l}</b><small>{d}</small></button>)}</motion.div>}</AnimatePresence>
    <div className="cover" ref={cover} aria-hidden="true"/>
    <footer><button className="txt" onClick={()=>setAbout(true)}>Sources et méthode</button></footer>
    <AnimatePresence>{about&&<motion.div key="v" className="veil" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>{setPick(false);setAbout(false)}}/>}
      {about&&<motion.aside key="a" role="dialog" aria-label="Sources" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={soft}><h2>Sources et méthode</h2>
        <p>Prix et autonomies : <a href="https://lobservatoiredelabagnole.fr/voitures-electriques/">L’Observatoire de la Bagnole</a>, décembre 2026. Chaque prix va avec l’autonomie de la même version. Finitions, batteries et recharge complétées avec des guides 2026 (Caroom, Tesla Mag, Vroomvolt, ev-ly, Go Electra, Wikipédia). Un tiret veut dire que je n’ai pas trouvé l’information.</p><p>Loyers : <a href="https://calculmalus.fr/leasing-voiture-electrique">calculmalus.fr</a> (CC BY 4.0), 8 novembre 2026. Certaines offres ont pu expirer.</p><p>Carte grise : <a href="https://meilleurecartegrise.fr/guides/carte-grise-2027/">tarifs 2027 par région</a>. Puissance fiscale supposée d’après le prix, malus non compté.</p><p>Aides : Service-Public pour la prime CEE et le leasing social, montants indicatifs de guides 2026. Aides des métropoles d’après mes-aides-auto.fr et leguidepourve.fr, à confirmer sur place.</p><p>Assurance : 400 € plus 1 % du prix, simple ordre de grandeur.</p><p>Hybrides : 9 modèles seulement, d’après <a href="https://euromotor.fr/blog/meilleure-voiture-hybride-2026-top-10/">euromotor</a> et d’autres guides 2026.</p><p>Images de base : illustrations par type de carrosserie, dessinées pour ce site. Photos : Wikimedia Commons, auteur et licence sur chaque image. Elles montrent parfois une autre finition ou une version thermique. Logos : propriété des marques.</p><button className="main" onClick={()=>setAbout(false)}>Fermer</button></motion.aside>}</AnimatePresence>
  </LayoutGroup></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>);
