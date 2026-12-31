// nom;prix;km WLTP;kWh;ch;recharge DC kW;0-100 s;4 roues motrices (x). Vide = non relevé. Relevés d'octobre à décembre 2026.
const T=`
DaciaSpring|Expression electric 80;17900;246;;80;;;
LeapmotorT03|Base;18300;275;37.3;;;;
RenaultTwingo E-Tech|Evolution;19490;264;27.5;80;50;;/Techno;21090;264;27.5;80;50;;
Citroënë-C3|You urbaine;20390;205;30;113;;;/You confort;23850;307;44;113;100;;/Max confort;28350;307;44;113;100;;
GeelyE2|Pro;20990;252;35.4;;;;/Pro +;24990;345;47.1;;;;/Max +;26990;345;47.1;;;;
LeapmotorB03|Look Pro;21900;300;39.8;;;;
FiatGrande Panda|POP;23900;318;43.8;113;;;
LeapmotorB03X|Look Pro;24400;292;39.8;;;;
BYDDolphin Surf|Boost;24490;322;43.2;88;85;;/Comfort;26490;310;43.2;156;85;;
MGMG4 Urban|Comfort 43;24995;325;43;149;;;/Comfort 54;27495;416;54;160;;;/Premium 54;30495;405;54;160;;;
VolkswagenID. Polo|Trend 37;24995;323;37;116;90;;/Life 37;29920;331;37;135;90;;/Life 52;35820;453;52;211;105;;/GTI;41450;431;52;226;105;;
HyundaiInster|42 kWh;25600;323;42;97;;;/Intuitive 49;28600;369;49;;;;
Citroënë-C3 Aircross|You confort;26090;309;44;113;100;;/You étendue;29950;399;54;113;100;;/Plus étendue;32050;399;54;113;100;;/Max étendue;34150;399;54;113;100;;
LeapmotorB05|Look Pro;26400;401;56.2;;;;
GACAion UT|Premium;26990;430;;204;;;/Luxury;28490;430;;204;;;
KiaEV2|Light 42;27340;312;42.2;147;;;/Air 61;33590;445;61;135;;;
ŠkodaEpiq|City 40;27980;327;38.5;135;;;/Element 55;34470;441;55;211;;;
VolkswagenID. Cross|Trend 37;27995;324;37;116;;;/Life 37;32900;312;37;135;;;/Life 52;37800;426;52;211;;;
Peugeote-208|136 Style;28400;363;46;136;100;9;/156 Style;35800;433;51;156;100;8.2;/136 Allure Plus;36500;363;46;136;100;9;/156 Allure Plus;37800;433;51;156;100;8.2;/156 GT Plus;39700;433;51;156;100;8.2;/156 GT Exclusive;41600;433;51;156;100;8.2;
Renault5 E-Tech|Evolution 120 urbaine;28490;321;40;120;80;;/Evolution 150 confort;32390;431;52;150;100;;
Fiat500e Berline|POP 95;28900;;23.8;95;;;/POP 118;32400;331;42;118;;;
LeapmotorB10|Look Pro;29900;400;60.8;;;;
Renault4 E-Tech|Evolution 120 urbaine;29990;314;40;120;80;;/Evolution 150 confort;33490;415;52;150;100;;
HyundaiIoniq 3|Select 42;29995;344;42.2;145;;9;/Select 61;33995;497;61;135;;9.6;
CupraRaval|Plus;30300;328;37;135;;;/Endurance;36600;447;52;211;;;/VZ;42700;388;52;226;;;
Fiat500e 3+1|POP 95;30400;;23.8;95;;;/POP 118;33900;331;42;118;;;
OpelFrontera|Edition 44;31490;308;44;113;;;/Edition étendue;33490;395;54;113;;;
Fiat500e Cabrio|POP 95;31900;;23.8;95;;;/POP 118;35400;331;42;118;;;
OpelCorsa|Edition 136;32090;354;;136;;;/Edition 156;33890;424;;156;;;
MGS5 EV|Comfort 49;32490;340;49;170;;;/Comfort 64;35990;480;64;231;;;/Luxury 64;38490;465;64;231;;;
Suzukie Vitara|Avantage;32500;344;;144;;;/Privilège;35300;426;;174;;;/Privilège ALLGRIP-e;37800;395;;184;;;x
MGMG4|Premium 64;33490;452;64;190;;;/Premium 77;36990;545;77;245;;;/XPOWER;38990;405;64;435;;;x
MiniCooper E|Cooper E;34000;;;;;;/Cooper SE;38000;400;;;;;
Citroënë-C4|You 136;34500;342;;136;;;/Plus 156;36450;416;;156;;;
BYDDolphin|Comfort;34990;427;60.5;;88;;/Design;36990;427;60.5;;88;;
VolkswagenID.3 Neo|Trend 50;34990;418;50;170;100;;/Life 58;40500;494;58;190;;;/Life 79;45900;630;79;231;183;;
VolkswagenID.3|Pure;34990;388;;170;;;/Pro;39990;434;59;204;;;/Pro S;42990;568;79;204;;;/GTX;46990;603;79;286;;;/GTX Performance;47990;597;79;326;;;
XPengL03|RWD Standard;34990;445;;;;;/RWD Long Range;37990;520;;;;;/RWD Long Range Ultra;42990;480;;;;;/AWD Performance Ultra;46990;440;;;;;x
Citroënë-C4 X|You 136;35200;352;;136;;;/Plus 156;37150;427;;156;;;
NissanLeaf|Engage 52;35300;453;52;;;;/Engage 75;40300;623;75;;;;
JeepAvenger|Longitude;35990;400;54;156;;;
GACAion V|Premium;35990;510;;204;;;
Lynk & Co02|Core;35995;435;;272;;;/More;39995;445;;272;;;
MiniAceman|Aceman E;36000;;;;;;/Aceman SE;40000;406;;;;;
Fiat600e|POP;36400;409;54;156;;;
ŠkodaElroq|City 60;36460;452;61;190;;;/Clever 85;44530;576;82;286;;;/Clever 85x;46810;575;82;299;;;x/RS;52340;560;82;340;;;x
KiaEV3|Air 58;36490;436;58.3;204;;;/Air 81;41490;604;81.4;204;;;/Earth 81 4x4;46390;569;81.4;;;;x
TeslaModel 3|Propulsion;36990;572;;;175;;/Premium Grande Autonomie Propulsion;44990;750;;;250;;/Premium Grande Autonomie Intégrale;49990;660;;;250;;x/Performance;57490;600;;;250;3.1;x
HyundaiKona Electric|Intuitive 48;37300;377;48;;;;/Intuitive 65;40700;514;65;;;;
OpelMokka|Edition;37490;402;;156;;;/Business;39090;401;;156;;;
RenaultMegane E-Tech|Techno;37900;501;67;220;165;;
GeelyE5|Pro;37990;430;60.2;;;;/Pro +;39990;475;68.4;;;;/Max +;41990;450;68.4;;;;
Peugeote-2008|Style;38500;405;51;156;100;;/Allure;40300;405;51;156;100;;/GT;42200;405;51;156;100;;/GT Exclusive;44100;405;51;156;100;;
AudiA2 e-tron|170 ch;38600;376;;170;;;/190 ch;42900;445;;190;;;/231 ch;46900;580;;231;;;/326 ch;52000;593;;326;;;
KiaEV4|Air 58;38690;440;58.3;;;;/Air 81;43290;625;81.4;204;;;/Earth 81 4x4;48890;560;81.4;;;;x
BYDAtto 3 Evo|Design;38990;510;;;220;;/Excellence;42490;470;;;220;;
VolvoEX30|P5 Start;39100;;;;;;/P5 Long Range Start;43300;475;;;;;/P3 Plus Business;46250;475;;;;;
NissanAriya|Engage 63;39300;404;63;;;;/Engage 87;45800;533;87;;;;/Advance e-4ORCE;52300;509;87;;;;x
ToyotaC-HR+|Design 58;39600;458;58;167;;;/Design 77;43900;607;77;224;;;/Performance AWD;51400;507;77;343;;;x
KiaPV5 Passenger|Essential 51;39650;;51.5;;;;/Essential 71;43650;412;71.2;;;;
RenaultScenic E-Tech|Techno confort;39990;467;67;220;;;/Techno grande autonomie;46990;642;89;220;150;;
CupraBorn|Born;40200;484;58;190;105;;/Endurance;46600;627;79;230;183;;/VZ;50200;629;79;325;;;
Citroënë-C5 Aircross|You 210;40990;524;73;210;160;;/Plus 230 grande autonomie;46990;680;97;230;160;;/Max 230 grande autonomie;50990;680;97;230;160;;
TeslaModel Y|Propulsion;40990;525;;;175;;/Premium Grande Autonomie Propulsion;46990;603;;;250;5.6;/Premium Grande Autonomie Intégrale;53990;622;;;250;4.8;x/Performance;62990;580;;;250;3.5;x
MitsubishiEclipse Cross|Invite 67;41390;;67;218;;;/Invite+ 87;44990;634;87;218;;;/Invite+ 89;45990;649;89;218;;;
FordExplorer électrique|Style 190;41490;436;;190;;;/Pack Premium 286;50490;578;;286;;;/Pack Premium 340;56590;508;;340;;;x
VolkswagenID.4|Pure 190 Life;42000;433;;190;;;/Pro 286 Life;47590;569;;286;175;;/Pro 4MOTION Life;49590;557;;299;;;x/GTX;53600;534;;340;;;x
KiaEV4 Fastback|Earth 58;42290;456;58.3;;;;/Earth 81;46890;624;81.4;;;;
XPengG6|RWD Standard;42990;470;68.5;;382;;/RWD Long Range;46990;525;;;;;/AWD Performance;50990;510;;;;;x
FordCapri|Style 190;43490;462;;190;;;/Pack Premium 286;52490;607;;286;;;/Pack Premium 340;58590;538;;340;;;x
ŠkodaEnyaq|Element 60;43710;456;61;190;;;/Element 85;46950;583;82;286;;;/Element 85x;49810;583;82;299;;;x/RS;55580;571;82;340;;;x
JeepCompass électrique|Altitude 74;43990;501;74;213;;;/Altitude 96;48490;674;96;231;;;
OpelGrandland|Edition 213;43990;521;;213;;;/Edition 230;46090;694;;230;;;/Ultimate 325;53690;487;;325;;;x
VolkswagenID. Tiguan|Trend 58;43990;454;58;190;;;/Life 77;46990;605;77;286;;;/Life 77 4MOTION;49650;564;77;299;;;x
Mercedes-BenzGLA électrique|GLA 200;44400;445;;;;;/GLA 250;46950;553;;;;;/GLA 250+;50700;654;;272;320;;/GLA 350 4MATIC;54700;641;;;;;x
ToyotabZ4X|Grande Autonomie;44900;569;;;;;/Performance AWD;47400;516;;;;;x
CupraTavascan|190;44990;441;;190;;;/Endurance 286;47430;555;;286;;;
KiaEV5|Air;44990;530;81.4;;;;/Earth 4x4;49990;491;81.4;;;;x
MGS6 EV|Luxury;44990;530;77;244;;;/Luxury Dual Motor;47990;485;77;361;;;x
Peugeote-3008|Allure Plus 210;45090;529;73;210;;;/Allure Plus 230 grande autonomie;46990;701;97;230;;;/GT Plus 325 AWD;50890;497;73;325;;;x
AudiQ4 e-tron|204 ch;45990;;;204;;;/286 ch;46990;511;77;286;165;;
AudiQ4 Sportback e-tron|204 ch;45990;410;;204;;;/286 ch;46990;525;77;286;165;;
XPengP7+|RWD Standard;45990;455;61.7;;350;;/RWD Long Range;49990;530;;;;;/AWD Performance;53990;500;;;;;x
Zeekr7GT|Core RWD;45990;519;;;;;/Long Range RWD;51490;655;;;;;/Privilege AWD;57490;558;;;;;x
HyundaiIoniq 5|Intuitive 63;46200;440;63;;;;/Intuitive 84;50200;570;84;229;;;
Peugeote-5008|Allure Plus 210;46690;502;73;210;;;/Allure Plus 230 grande autonomie;51290;667;97;230;;;
Polestar2|Standard range;46800;554;;;;;/Long range;49800;659;;;;;/Long range Dual motor;59100;596;;;;;x
Mercedes-BenzGLB électrique|GLB 200;46950;430;;;;;/GLB 250;49950;527;;;;;/GLB 250+;55900;631;;;;;/GLB 350 4MATIC;61100;615;;;;;x
VolvoEX40|P5 Start;46950;477;;;;;/P5 Long Range Plus;53450;571;;;;;
BMWiX1|iX1 20;46990;516;64.8;204;130;;
BYDSealion 7|Comfort;46990;482;;;;;/Excellence;56490;502;;;;;
DSN°7|FWD 230;46990;542;;230;;;/Long Range 245;50610;738;;245;;;/Étoile AWD 350;71520;656;;350;;;x
DSN°8|FWD 230;46990;557;;230;;;/Long Range 245;50610;756;;245;;;/Étoile AWD 350;74020;664;;350;;;x
BYDSeal|Design;47990;570;;;150;;/Excellence;50990;520;;;150;;
ToyotabZ4X Touring|Grande Autonomie;48400;591;;;;;/Performance AWD;51900;528;;;;;x
Mercedes-BenzCLA électrique|CLA 200;49250;541;58;;;;/CLA 250+;54650;791;85;272;320;6.7;/CLA 350 4MATIC;63900;769;85;354;;;x
ŠkodaEnyaq Coupé|Element 85;49700;592;82;286;;;/Element 85x;52560;592;82;299;;;x/RS;58330;577;82;340;;;x
KiaEV6|Earth;49990;582;84;;;;/Earth 4x4;53990;546;84;;;;x
Mercedes-BenzCLA Shooting Brake|CLA 200;50650;524;;;;;/CLA 250+;56050;767;;;;;/CLA 350 4MATIC;65300;742;;;;;x
FordMustang Mach-E|268 ch;52490;470;;268;;;/Premium 276;65490;615;;276;;;
Zeekr7X|Core RWD;52990;482;;;;;/Long Range RWD;57990;627;;;;;
VolkswagenID.7|Pure;53000;;;204;;;/Pro;59290;599;77;286;;;/Pro S Life Max;62690;703;86;286;;;
VolkswagenID.7 Tourer|Pure;53700;;;204;;;/Pro;59990;587;77;286;;;/Pro S Life Max;63390;681;86;286;;;
Mercedes-BenzClasse C électrique|C 200;53799;532;;;;;/C 300 4M;62999;682;;;;;x/C 400 4M;66399;753;;;;;x
MGIM5|2WD;53990;655;100;407;;;/4WD;59990;575;100;751;;;x
ŠkodaPeaq|Clever 90;56460;644;91;286;;;/Clever 90x;59310;611;91;299;;;x
Polestar4 SUV|Rear motor;56800;630;;;;;/Dual motor;64800;600;;;;;x
BMWi4 Gran Coupé|i4 35;57850;;;;;;/i4 40;64250;607;;;;;
BMWi3 Berline|i3 40;59900;702;82.8;;300;;/i3 50;65400;908;108.7;;400;;
XPengG9|RWD Standard;59990;;;;;;/RWD Long Range;63990;585;;;;;
Zeekr001|Long Range RWD;59990;620;;;;;/Performance AWD;65990;594;;;;;x
Mercedes-BenzGLC électrique|GLC 250;64900;646;;;;;/GLC 300 4M;68500;613;;;;;x/GLC 400 4M;71900;673;;;;;x
AudiA6 Sportback e-tron|240 kW;64950;607;;326;;;/280 kW;74700;744;;381;;;
BMWiX3|iX3 40;66050;632;82.6;320;300;;/iX3 40 xDrive;68550;609;82.6;;300;;x/iX3 50;74050;790;108.7;469;400;4.9;x
AudiA6 Avant e-tron|240 kW;66450;;;326;;;/280 kW;76200;704;;381;;;
VolvoEX60|P6;67500;611;;;;;/P10 AWD;72300;659;;;;;x/P12 AWD;78900;811;;;;;x`;
const n=x=>x===''||x==null?null:+x;
export const VERSIONS=Object.fromEntries(T.trim().split('\n').map(l=>{const i=l.indexOf('|');return[l.slice(0,i),l.slice(i+1).split('/').map(v=>{const [nom,prix,km,kwh,ch,dc,acc,x]=v.split(';');return{nom,prix:+prix,km:n(km),kwh:n(kwh),ch:n(ch),dc:n(dc),acc:n(acc),q4:x==='x'}})]}));
// Version à laquelle correspond l'offre de location relevée (sinon la première)
export const OFFRE_V={KiaEV2:1,HyundaiInster:1,'VolkswagenID.4':1,ŠkodaEnyaq:1,'Citroënë-C3':1};
export const versions=c=>{const v=VERSIONS[c.id];
  if(!v)return[{...c,vid:c.id,i:0,nom:c.version,n:1}];
  return v.map((x,i)=>({...c,vid:i?c.id+'#'+i:c.id,i,n:v.length,nom:x.nom,version:x.nom,prix:x.prix,auto:x.km,autoV:x.km,kwh:x.kwh,ch:x.ch,dc:x.dc,acc:x.acc,q4:x.q4}))};
