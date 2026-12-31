// Règles relevées en décembre 2026 (Service-Public et guides). Montants indicatifs.
export const VILLES={
 '':null,
 'Bordeaux Métropole':{min:2000,max:6000,rfr:null,loc:false,casse:true,note:'Barème à faire confirmer par la métropole.'},
 'Grand Annecy':{min:3000,max:3000,rfr:null,loc:null,casse:true,note:'Dossier à déposer avant la commande.'},
 'Marseille (ZFE)':{min:0,max:5000,rfr:null,loc:false,casse:true,note:'Ancienne voiture Crit’Air 4 ou plus à détruire.'},
 'Métropole de Lyon':{min:500,max:3000,rfr:26200,loc:null,casse:true,note:'Ancienne voiture Crit’Air 2, 3 ou 4 à céder. Dossier avant l’achat.'},
 'Rouen Normandie':{min:2000,max:5000,rfr:null,loc:null,casse:null,note:'Non cumulable avec le leasing social.'},
 'Toulouse Métropole':{min:2000,max:5000,rfr:35052,loc:true,casse:true,note:'Ancienne voiture à mettre au rebut.'}};
export const decile=r=>[1970,7640,11250,14130,16880,19600,22770,27310,35880].findIndex(x=>r<=x)+1||10;
export function aides(m){
  const part=m.rfr/Math.max(1,m.parts),d=decile(part),profil=part<=11250?'d13':part<=16880?'d45':'autre',cee={d13:5700,d45:4700,autre:3500}[profil],L=[];
  L.push({n:'Prime CEE',ok:'oui',min:cee,max:cee+2000,txt:'Électrique neuve à 47 000 € maximum, moins de 2 400 kg, score environnemental d’au moins 60. Le haut de la fourchette vaut pour une voiture et une batterie européennes. Chaque vendeur fixe son montant.'});
  if(d>=6&&d<=8&&m.kmpro>12000){const t=new Date()<new Date(2027,0,1);L.push({n:'Bonus gros rouleur',ok:t?'verif':'non',txt:t?'Tu as le profil, mais la commande doit être signée avant le 1er janvier 2027. Exemple chez Renault : 6 030 € au total.':'Tu aurais eu le profil, mais il fallait commander avant le 1er janvier 2027.'})}
  const ls=part<=16880&&(m.trajet||m.kmpro>8000);
  L.push({n:'Leasing social',ok:ls?'verif':'non',alt:true,txt:ls?'Loyer de 200 € par mois maximum, sans apport, 3 ans minimum. Il remplace la prime CEE. Les places de l’édition 2026 sont limitées et les règles 2027 ne sont pas publiées.':part>16880?'Réservé aux foyers jusqu’à 16 880 € par part.':'Il faut plus de 10 km de trajet domicile-travail en voiture, ou plus de 8 000 km par an pour le travail.'});
  const v=VILLES[m.ville];let loc=[0,0];
  if(v){const no=v.rfr&&part>v.rfr?`Réservée aux foyers jusqu’à ${v.rfr.toLocaleString('fr-FR')} € par part.`:v.casse&&!m.casse?'Il faut se séparer d’une ancienne voiture polluante.':v.loc===false&&m.mode==='louer'?'Valable à l’achat, pas en location.':null;
    if(!no)loc=[v.min,v.max];L.push({n:m.ville,ok:no?'non':'verif',min:no?null:v.min,max:no?null:v.max,txt:no||v.note})}
  if(m.region==='Hauts-de-France')L.push({n:'Carte grise à moitié prix',ok:'oui',txt:'La région divise la taxe par deux pour une électrique.'});
  return{part,d,profil,L,ls,min:cee+loc[0],max:cee+2000+loc[1]}}
