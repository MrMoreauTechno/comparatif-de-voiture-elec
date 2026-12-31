import React from 'react';
/* Image de base, incluse dans la page : une silhouette par type de carrosserie, dessinée pour ce site.
   Elle ne représente pas le modèle exact ; la vraie photo la remplace dès qu'elle est chargée. */
// x0 avant, x1 arrière, wf/wr roues, r rayon, yh capot, xw bas de pare-brise, xa/ya début du toit, xb/yb fin du toit, xs/ys bas de lunette, yt haut de la poupe
const F={
 citadine:{x0:215,x1:738,wf:310,wr:645,r:50,yh:318,xw:352,xa:440,ya:226,xb:640,yb:232,xs:712,ys:312,p:[470,585]},
 compacte:{x0:180,x1:775,wf:285,wr:668,r:53,yh:322,xw:350,xa:455,ya:228,xb:655,yb:238,xs:748,ys:316,p:[482,615]},
 suv:{x0:165,x1:795,wf:280,wr:680,r:60,yh:296,xw:330,xa:425,ya:194,xb:690,yb:204,xs:768,ys:292,p:[455,600]},
 suvcoupe:{x0:160,x1:800,wf:278,wr:684,r:60,yh:300,xw:332,xa:435,ya:200,xb:600,yb:212,xs:775,ys:290,p:[460,605]},
 grandsuv:{x0:135,x1:825,wf:262,wr:706,r:64,yh:282,xw:318,xa:410,ya:172,xb:735,yb:180,xs:802,ys:280,p:[445,605]},
 cube:{x0:165,x1:790,wf:275,wr:680,r:63,yh:272,xw:338,xa:372,ya:160,xb:752,yb:160,xs:778,ys:270,p:[450,600]},
 berline:{x0:130,x1:830,wf:255,wr:704,r:55,yh:312,xw:335,xa:460,ya:238,xb:610,yb:244,xs:752,ys:302,p:[478,622]},
 break:{x0:130,x1:830,wf:255,wr:704,r:55,yh:312,xw:335,xa:460,ya:238,xb:735,yb:248,xs:812,ys:304,p:[478,622]},
 coupe:{x0:140,x1:820,wf:262,wr:700,r:56,yh:314,xw:365,xa:485,ya:256,xb:580,yb:256,xs:760,ys:304,p:[510,680]},
 ludo:{x0:175,x1:792,wf:285,wr:690,r:54,yh:282,xw:300,xa:395,ya:166,xb:745,yb:166,xs:782,ys:280,p:[430,600]},
 van:{x0:120,x1:845,wf:235,wr:720,r:57,yh:274,xw:215,xa:325,ya:142,xb:800,yb:142,xs:838,ys:270,p:[385,590]}};
const G={
 citadine:/Spring|T03|Twingo|ë-C3$|Grande Panda|Dolphin Surf|Inster|500e|^E2$|^B03$|ID\. Polo|e-208|^5 E-Tech|Raval|A290|Corsa|Cooper E|Clio|Yaris|MG3|^EV2$|Aion UT/,
 van:/Jumpy|SpaceTourer|Expert|Traveller|Vivaro|Zafira|Proace|Tourneo Custom|Staria|VLE|PV5/,
 ludo:/Berlingo|Rifter|Combo|Kangoo|Townstar|Tourneo Courier/,
 cube:/Classe G/,
 coupe:/Cyberster|^Z$/,
 break:/Avant|Touring|Tourer|SW$|Shooting|7GT|Turismo|Z9GT|Ioniq 9 x/,
 suvcoupe:/Sportback|iX2|iX4|^Capri|Coupé$|coupé$|ID\.5|EC40|C-HR|^3$|IM6|SUV$|G6|Tavascan|A390|EV6|N°7|N°8|YU7|Mach-E|^RZ|CX-6e|ë-C4$|N°4/,
 grandsuv:/Ioniq 9|EV9|EX90|iX$|iX5|Range Rover|Tang|G9|Cayenne$|5008|Peaq|Hilux|^SQ/,
 berline:/Model 3|i4|i3|i5|i7|Seal$|ES90|^ES$|ID\.7|EQS|CLA|Classe C|AMG GT Coupé|IM5|P7|6e$|^2$|^5$|Taycan|e-tron GT|SU7|Ioniq 6|ë-C4 X|EV4 Fastback|001/,
 compacte:/MG4|ID\.3|Born|Leaf|Dolphin$|Megane|e-308|Astra|EV4|Ioniq 3|A2 |^B05$|Ioniq 5/};
export const forme=c=>{const m=c.modele;if(/A6 Sportback|S6 Sportback/.test(m))return'berline';if(c.marque==='Jaecoo')return'suv';if(/^EV4 Fastback/.test(m))return'berline';if(/^AMG GT Coupé/.test(m))return'berline';if(/Turismo|Tourer/.test(m)&&c.marque!=='Opel'||/Sports Tourer/.test(m))return'break';if(/bZ4X/.test(m))return'suv';
  for(const k of['van','ludo','cube','coupe','break','berline','suvcoupe','grandsuv','citadine','compacte'])if(G[k].test(m))return k;return'suv'};
const TON=['#b8c4cc','#3d6b8f','#a33b36','#4d6a5a','#d9dcdd','#4a4f57','#c98a3a','#6f7fa8','#8f9a86','#5b2e3a'];
const mix=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*(k<0?1+k:1-k)+(k>0?255*k:0)))).toString(16).padStart(2,'0')).join('');
let uid=0;
function Roue({x,y,r}){return <g transform={`translate(${x} ${y})`}><circle r={r} fill="#17191c"/><circle r={r*.74} fill="#5c636b"/><circle r={r*.7} fill="#c9ced3"/>{Array.from({length:10},(_,i)=><path key={i} transform={`rotate(${i*36})`} d={`M${-r*.055} ${-r*.14}L${-r*.13} ${-r*.67}Q0 ${-r*.72} ${r*.13} ${-r*.67}L${r*.055} ${-r*.14}Z`} fill={i%2?'#3a4047':'#2a2e33'}/>)}<circle r={r*.17} fill="#8d959d"/><circle r={r*.09} fill="#3a4047"/></g>}
export const Base=React.memo(function Base({car}){
  const id=React.useState(()=>'b'+uid++)[0],k=forme(car),f=F[k],sol=450,cy=sol-f.r,h=[...(car.marque+car.modele)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),t=TON[h%TON.length];
  const {x0,x1,wf,wr,r,yh,xw,xa,ya,xb,yb,xs,ys}=f,bas=sol-r*.52,ceint=yh+8,a=r+9;
  const nez=k==='van'||k==='cube'?10:26,arc=x=>`L${x+a} ${bas}A${a} ${a} 0 0 0 ${x-a} ${bas}`;
  const corps=`M${x0+14} ${bas}Q${x0-2} ${bas-8} ${x0} ${bas-42}Q${x0+2} ${yh+nez+8} ${x0+30} ${yh+nez*.8}Q${(x0+xw)/2+10} ${yh+2} ${xw} ${yh}Q${xw+(xa-xw)*.52} ${ya+(yh-ya)*.36} ${xa} ${ya+3}Q${(xa+xb)/2} ${ya-12} ${xb} ${yb}Q${xb+(xs-xb)*.62} ${yb+(ys-yb)*.3} ${xs} ${ys-6}Q${x1-4} ${ys} ${x1} ${ys+34}L${x1+2} ${bas-34}Q${x1+1} ${bas-3} ${x1-16} ${bas}${arc(wr)}${arc(wf)}Z`;
  const v=8,vit=`M${xw+22} ${ceint}Q${xw+(xa-xw)*.6} ${ya+(yh-ya)*.36} ${xa+10} ${ya+v+6}Q${(xa+xb)/2} ${ya-1} ${xb-6} ${yb+v+4}Q${xb+(xs-xb)*.48} ${yb+(ys-yb)*.36} ${xs-26} ${ys-10}L${xs-40} ${ceint-6}Z`;
  return <svg className="base" viewBox="75 70 810 506" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id={id+'m'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef1f3"/><stop offset=".68" stopColor="#d3dadf"/><stop offset=".7" stopColor="#b9c2c9"/><stop offset="1" stopColor="#dde2e6"/></linearGradient>
    <radialGradient id={id+'h'} cx=".5" cy=".42" r=".6"><stop offset="0" stopColor="#fff" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
    <linearGradient id={id+'c'} x1="0" y1={ya} x2="0" y2={bas} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix(t,.24)}/><stop offset=".42" stopColor={mix(t,.18)}/><stop offset=".56" stopColor={t}/><stop offset=".8" stopColor={mix(t,-.22)}/><stop offset="1" stopColor={mix(t,-.5)}/></linearGradient>
    <linearGradient id={id+'v'} x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#6d7c88"/><stop offset=".45" stopColor="#27313a"/><stop offset="1" stopColor="#141a1f"/></linearGradient>
    <radialGradient id={id+'o'}><stop offset="0" stopColor="#0d1216" stopOpacity=".62"/><stop offset=".6" stopColor="#0d1216" stopOpacity=".3"/><stop offset="1" stopColor="#0d1216" stopOpacity="0"/></radialGradient><clipPath id={id+'k'}><path d={corps}/></clipPath><clipPath id={id+'w'}><path d={vit}/></clipPath></defs>
    <rect width="960" height="600" fill={`url(#${id}m)`}/><rect width="960" height="420" fill={`url(#${id}h)`}/><ellipse cx={(x0+x1)/2} cy={sol+3} rx={(x1-x0)*.56} ry="26" fill={`url(#${id}o)`}/>
    <circle cx={wf} cy={cy} r={a+2} fill="#101316"/><circle cx={wr} cy={cy} r={a+2} fill="#101316"/><rect x={wf} y={bas-30} width={wr-wf} height="32" fill="#101316"/>
    <path d={corps} fill={`url(#${id}c)`}/>
    <g clipPath={`url(#${id}k)`}><path d={`M${x0} ${bas-26}H${x1+10}V${bas+4}H${x0}Z`} fill="#15191d" opacity=".78"/><path d={`M${x0} ${yh+46}Q${(x0+x1)/2} ${yh+22} ${x1+10} ${yh+38}L${x1+10} ${yh+46}Q${(x0+x1)/2} ${yh+32} ${x0} ${yh+54}Z`} fill="#fff" opacity=".28"/>
      {f.p.map(x=><path key={x} d={`M${x} ${ya}L${x+4} ${yh+20}Q${x+6} ${(yh+bas)/2+20} ${x-4} ${bas-26}`} fill="none" stroke="#0b0e11" strokeOpacity=".38" strokeWidth="2"/>)}
      {[wf,wr].map(x=><circle key={x} cx={x} cy={cy} r={a+5} fill="none" stroke="#0b0e11" strokeOpacity=".22" strokeWidth="4"/>)}
      <path d={`M${x0-4} ${yh+nez+18}L${x0+58} ${yh+nez+6}L${x0+50} ${yh+nez+18}L${x0-4} ${yh+nez+32}Z`} fill="#f7fbff"/><path d={`M${x1+6} ${ys+34}L${x1-46} ${ys+28}L${x1-42} ${ys+39}L${x1+6} ${ys+47}Z`} fill="#d3322b"/></g>
    <path d={vit} fill={`url(#${id}v)`}/><g clipPath={`url(#${id}w)`}><path d={`M${xa+30} ${ya}L${xa+95} ${ya}L${xa+20} ${ceint}L${xa-45} ${ceint}Z`} fill="#fff" opacity=".13"/><path d={`M${xb-70} ${ya}L${xb-40} ${ya}L${xb-115} ${ceint}L${xb-145} ${ceint}Z`} fill="#fff" opacity=".1"/>{f.p.map(x=><path key={x} d={`M${x-4} ${ya-8}h10l4 ${ceint-ya+16}h-10Z`} fill="#0f1316"/>)}</g>
    {f.p.map(x=><rect key={x} x={x-52} y={yh+30} width="34" height="5" rx="2.5" fill={mix(t,-.45)}/>)}<path d={`M${xw+34} ${ceint-4}q-4 -19 16 -20l12 1q4 13 -4 19Z`} fill={mix(t,-.3)}/>
    <Roue x={wf} y={cy} r={r}/><Roue x={wr} y={cy} r={r}/></svg>});
