import {OFFRES,REGIONS} from './data.js';
import {OFFRE_V} from './versions.js';
export const offre=c=>(OFFRE_V[c.id]||0)===(c.i||0)?OFFRES[c.id]:undefined;
// Prime CEE : la Model 3 est absente de la liste officielle ; pour les marques surtout produites en Chine, on ne déduit rien d'office
const DOUTE=new Set(['BYD','MG','Leapmotor','XPeng','Zeekr','GAC','Geely','Jaecoo','Lynk & Co','Denza','Polestar']);
export const primeEtat=c=>c.avenir||c.type!=='Électrique'||c.prix>47000||c.id==='TeslaModel 3'?'non':DOUTE.has(c.marque)?'verif':'oui';
export const eur=n=>Math.round(n).toLocaleString('fr-FR')+' €';
export const conso=c=>c.kwh&&c.autoV?c.kwh/c.autoV*100:null;
export const pacTxt=p=>p===null?'Sans objet':p==='serie'?'De série, selon finition':p==='non'?'Non proposée':p.startsWith('option')?`En option, ${eur(+p.split(':')[1])}`:'À vérifier chez le vendeur';
export const cv=c=>c.prix<28000?4:c.prix<40000?5:c.prix<50000?7:9;
export const carteGrise=(c,r)=>REGIONS[r]*cv(c)*(c.type==='Électrique'&&r==='Hauts-de-France'?.5:1)+13.76;
export const assurance=c=>Math.round((400+c.prix*.01)/10)*10;
export const PROFILS={aucune:['Sans prime',0],d13:['Déciles 1 à 3',5700],d45:['Déciles 4 et 5',4700],autre:['Déciles 6 à 10',3500]};
export const eligible=c=>primeEtat(c)==='oui';
export const prime=(c,p)=>eligible(c)&&PROFILS[p.profil][1]?PROFILS[p.profil][1]+(p.eu?1200:0):0;
const pmt=(cap,res,taux,n)=>{const r=taux/1200;return Math.max(0,r?(cap-res/(1+r)**n)*r/(1-(1+r)**-n):(cap-res)/n)};
// Montage d'achat : prix + carte grise, moins les aides et la reprise ; ton apport couvre une part, le crédit le reste
export const montage=(c,p)=>{const cg=carteGrise(c,p.region),brut=c.prix+cg;let left=brut;const take=x=>{const y=Math.min(left,Math.max(0,x||0));left-=y;return y};
  const pr=take(prime(c,p)),local=take(c.type==='Électrique'?p.local:0),reprise=take(p.reprise),apport=take(p.apport),emprunt=left,mens=pmt(emprunt,0,p.taux,p.mois),interets=mens*p.mois-emprunt;
  return{prix:c.prix,cg,brut,prime:pr,local,reprise,apport,emprunt,mens,interets,poche:apport+mens*p.mois}};
export const credit=(c,p)=>montage(c,p).mens;
// Énergie par mois. Électricité au tarif de base EDF (0,2001 €/kWh, août 2026) avec 10 % de pertes, E10 à 1,889 €/l (31 déc. 2026)
export const energie=(c,p)=>{const km=p.kman/12/100,e=(conso(c)||17)*1.1*.2001;return c.type==='Électrique'?km*e:c.type==='Hybride'?km*c.conso*1.889:km*(.5*18*1.1*.2001+.5*6*1.889)};
export const loa=(c,p)=>{const o=offre(c);
  if(o?.type==='LOA'){const m=o.note.match(/([\d\s]{5,}) €/);return{reel:true,loyer:o.loyer,premier:o.premier,mois:o.mois,km:o.km,rachat:m?+m[1].replace(/\D/g,''):null}}
  const rachat=c.prix*p.vr/100,mois=Math.min(p.mois,60);return{reel:false,loyer:pmt(c.prix-prime(c,p)-p.apport-p.reprise,rachat,p.taux,mois),premier:p.apport+p.reprise,mois,rachat}};
export const lld=c=>offre(c)?.type==='LLD'?offre(c):null;
