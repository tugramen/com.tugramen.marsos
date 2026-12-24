var LANG="tr";
var TARGET_HEAD=0;
var DISP_HEAD=0;
var HAS_HEAD=false;
var LOCK_HEAD=null;
var ABS_LOCKED=false;
var LAT=null;
var LON=null;
var ACC=null;
var ALT=null;
var SIREN_ON=false;
var SIREN_TMR=null;
var WHISTLE_ON=false;
var AUDIO_CTX=null;
var OSC_NODE=null;
var I18N={
tr:{
emerg:"ACIL DURUM MERKEZI",
sirenOff:"SIREN KAPALI - BAS",
sirenOn:"SIREN AKTIF - DURDUR",
call911:"ACIL HATTI ARA",
smsGps:"GPS SMS GONDER",
gpsTitle:"CEVRIMDISI GPS KONUMU",
acc:"DOGRULUK: ",
alt:"RAKIM: ",
refGps:"KONUM YENILE",
copyGps:"KOORDINAT KOPYALA",
copied:"KOPYALANDI",
lockNone:"HEDEF YON: KADRANA DOKUN KILITLE",
lockBtn:"YONU KILITLE",
unlockBtn:"KILIDI AC",
calib:"SENSOR YENILE",
left:"SOLA DON",
right:"SAGA DON",
onTarget:"HEDEFTESIN",
dirs:["K","KD","D","GD","G","GB","B","KB"],
card:{0:"K",90:"D",180:"G",270:"B"},
medTitle:"TIBBI KIMLIK VE ICE",
blood:"KAN GRUBU",
allergy:"ILAC ALERJISI",
name:"AD SOYAD",
iceName:"ACIL KISI (ICE)",
iceTel:"ICE TELEFON",
callIce:"ACIL KISIYI ARA (ICE)",
toolsTitle:"HAYATTA KALMA ARACLARI",
whistleOff:"ENKAZ DUDUGU (3200 HZ)",
whistleOn:"DUDUK CALIYOR - DURDUR",
screenLight:"EKRAN FENERI (TAM BEYAZ)",
checkTitle:"DEPREM / ACIL CANTA KONTROLU",
torchExit:"KAPATMAK ICIN EKRANA DOKUN",
navSos:"SOS",
navComp:"PUSULA",
navMed:"KIMLIK",
navTools:"ARACLAR",
items:["Su (En az 2 Litre)","Duduk ve El Feneri","Ilk Yardim Cantasi","Powerbank ve Kablo","Kimlik ve Nakit Para","Duzenli Ilaclar"]
},
en:{
emerg:"EMERGENCY CENTER",
sirenOff:"SIREN OFF - TAP",
sirenOn:"SIREN ACTIVE - STOP",
call911:"CALL EMERGENCY SERVICES",
smsGps:"SEND GPS SMS",
gpsTitle:"OFFLINE GPS LOCATION",
acc:"ACCURACY: ",
alt:"ALTITUDE: ",
refGps:"REFRESH GPS",
copyGps:"COPY COORDINATES",
copied:"COPIED",
lockNone:"TARGET BEARING: TAP DIAL TO LOCK",
lockBtn:"LOCK BEARING",
unlockBtn:"UNLOCK BEARING",
calib:"RESET SENSOR",
left:"TURN LEFT",
right:"TURN RIGHT",
onTarget:"ON TARGET",
dirs:["N","NE","E","SE","S","SW","W","NW"],
card:{0:"N",90:"E",180:"S",270:"W"},
medTitle:"MEDICAL ID & ICE",
blood:"BLOOD TYPE",
allergy:"DRUG ALLERGIES",
name:"FULL NAME",
iceName:"ICE CONTACT",
iceTel:"ICE PHONE",
callIce:"CALL ICE CONTACT",
toolsTitle:"SURVIVAL TOOLS",
whistleOff:"RESCUE WHISTLE (3200 HZ)",
whistleOn:"WHISTLE ACTIVE - STOP",
screenLight:"SCREEN TORCH (MAX WHITE)",
checkTitle:"EMERGENCY KIT CHECKLIST",
torchExit:"TAP SCREEN TO CLOSE",
navSos:"SOS",
navComp:"COMPASS",
navMed:"MED ID",
navTools:"TOOLS",
items:["Water (At least 2L)","Whistle & Flashlight","First Aid Kit","Powerbank & Cable","ID Card & Cash","Daily Medications"]
},
es:{
emerg:"CENTRO DE EMERGENCIA",
sirenOff:"SIRENA APAGADA - PULSA",
sirenOn:"SIRENA ACTIVA - PARAR",
call911:"LLAMAR SERVICIOS DE EMERGENCIA",
smsGps:"ENVIAR SMS GPS",
gpsTitle:"UBICACION GPS SIN RED",
acc:"PRECISION: ",
alt:"ALTITUD: ",
refGps:"ACTUALIZAR GPS",
copyGps:"COPIAR COORDENADAS",
copied:"COPIADO",
lockNone:"RUMBO OBJETIVO: TOCA ESFERA",
lockBtn:"FIJAR RUMBO",
unlockBtn:"LIBERAR RUMBO",
calib:"REINICIAR SENSOR",
left:"GIRA IZQUIERDA",
right:"GIRA DERECHA",
onTarget:"EN RUMBO",
dirs:["N","NE","E","SE","S","SO","O","NO"],
card:{0:"N",90:"E",180:"S",270:"O"},
medTitle:"ID MEDICA Y CONTACTO ICE",
blood:"TIPO DE SANGRE",
allergy:"ALERGIAS A MEDICAMENTOS",
name:"NOMBRE COMPLETO",
iceName:"CONTACTO ICE",
iceTel:"TELEFONO ICE",
callIce:"LLAMAR CONTACTO ICE",
toolsTitle:"HERRAMIENTAS SUPERVIVENCIA",
whistleOff:"SILBATO RESCATE (3200 HZ)",
whistleOn:"SILBATO ACTIVO - PARAR",
screenLight:"LINTERNA PANTALLA",
checkTitle:"LISTA MOCHILA EMERGENCIA",
torchExit:"TOCA PANTALLA PARA CERRAR",
navSos:"SOS",
navComp:"BRUJULA",
navMed:"ID MED",
navTools:"EXTRAS",
items:["Agua (Minimo 2 Litros)","Silbato y Linterna","Botiquin Primeros Auxilios","Bateria Externa y Cable","Identificacion y Efectivo","Medicamentos Diarios"]
}
};
function br(fn,arg){
try{
if(window.MarsosBridge&&typeof window.MarsosBridge[fn]==="function"){
return arg!==undefined?window.MarsosBridge[fn](arg):window.MarsosBridge[fn]();
}
}catch(e){}
return null;
}
function el(id){
return document.getElementById(id);
}
function showTab(name){
var tabs=["Sos","Comp","Med","Tools"];
var i;
for(i=0;i<tabs.length;i++){
el("tab"+tabs[i]).className=tabs[i]===name?"tab act":"tab";
el("nav"+tabs[i]).className=tabs[i]===name?"nbtn act":"nbtn";
}
br("vib",25);
}
function mkEl(cls,rot,txt){
var d=document.createElement("div");
d.className=cls;
d.style.transform="rotate("+rot+"deg)";
if(txt!==undefined)d.textContent=txt;
return d;
}
function buildDial(){
var box=el("ipTicks");
if(!box)return;
box.innerHTML="";
var i;
var c=I18N[LANG].card;
for(i=0;i<360;i+=5){
var maj=(i%30===0);
box.appendChild(mkEl("ipTick"+(maj?" maj":"")+(i===0?" n":""),i));
if(maj){
box.appendChild(mkEl("ipDegNum",i,String(i)));
if(c[i])box.appendChild(mkEl("ipCardLbl"+(i===0?" n":""),i,c[i]));
}
}
}
function setLang(l){
LANG=l;
localStorage.setItem("marsos_lang",l);
el("langTr").className=l==="tr"?"lbtn act":"lbtn";
el("langEn").className=l==="en"?"lbtn act":"lbtn";
el("langEs").className=l==="es"?"lbtn act":"lbtn";
var t=I18N[l];
el("lblEmergTitle").textContent=t.emerg;
el("lblSirenState").textContent=SIREN_ON?t.sirenOn:t.sirenOff;
el("btnCall911").textContent=t.call911;
el("btnSmsGps").textContent=t.smsGps;
el("lblGpsTitle").textContent=t.gpsTitle;
el("btnRefreshGps").textContent=t.refGps;
el("btnCopyGps").textContent=t.copyGps;
el("btnLockDir").textContent=LOCK_HEAD===null?t.lockBtn:t.unlockBtn;
el("btnCalib").textContent=t.calib;
el("lblMedTitle").textContent=t.medTitle;
el("lblBlood").textContent=t.blood;
el("lblAllergy").textContent=t.allergy;
el("lblName").textContent=t.name;
el("lblIceName").textContent=t.iceName;
el("lblIceTel").textContent=t.iceTel;
el("btnCallIce").textContent=t.callIce;
el("lblToolsTitle").textContent=t.toolsTitle;
el("btnWhistle").textContent=WHISTLE_ON?t.whistleOn:t.whistleOff;
el("btnScreenLight").textContent=t.screenLight;
el("lblCheckTitle").textContent=t.checkTitle;
el("lblTorchExit").textContent=t.torchExit;
el("navSos").textContent=t.navSos;
el("navComp").textContent=t.navComp;
el("navMed").textContent=t.navMed;
el("navTools").textContent=t.navTools;
buildDial();
updateGpsUi();
updateLockUi();
renderCheck();
}
function stopAudio(){
if(SIREN_TMR){clearInterval(SIREN_TMR);SIREN_TMR=null;}
if(OSC_NODE){try{OSC_NODE.stop();OSC_NODE.disconnect();}catch(e){}OSC_NODE=null;}
}
function startTone(freq,sweep){
stopAudio();
try{
var AC=window.AudioContext||window.webkitAudioContext;
if(!AUDIO_CTX)AUDIO_CTX=new AC();
if(AUDIO_CTX.state==="suspended")AUDIO_CTX.resume();
OSC_NODE=AUDIO_CTX.createOscillator();
var g=AUDIO_CTX.createGain();
OSC_NODE.type="square";
OSC_NODE.frequency.setValueAtTime(freq,AUDIO_CTX.currentTime);
g.gain.setValueAtTime(0.95,AUDIO_CTX.currentTime);
OSC_NODE.connect(g);
g.connect(AUDIO_CTX.destination);
OSC_NODE.start();
if(sweep){
var hi=false;
SIREN_TMR=setInterval(function(){
hi=!hi;
if(OSC_NODE)OSC_NODE.frequency.setValueAtTime(hi?1450:820,AUDIO_CTX.currentTime);
br("vib",250);
br("beep");
},420);
}
}catch(e){
if(sweep)SIREN_TMR=setInterval(function(){br("beep");br("vib",300);},450);
}
}
function toggleSiren(){
if(WHISTLE_ON){WHISTLE_ON=false;el("btnWhistle").className="actBtn amb full";}
SIREN_ON=!SIREN_ON;
el("btnSos").className=SIREN_ON?"sosBtn on":"sosBtn";
el("lblSirenState").textContent=SIREN_ON?I18N[LANG].sirenOn:I18N[LANG].sirenOff;
el("btnWhistle").textContent=I18N[LANG].whistleOff;
if(SIREN_ON)startTone(900,true);else stopAudio();
}
function toggleWhistle(){
if(SIREN_ON){SIREN_ON=false;el("btnSos").className="sosBtn";el("lblSirenState").textContent=I18N[LANG].sirenOff;}
WHISTLE_ON=!WHISTLE_ON;
el("btnWhistle").className=WHISTLE_ON?"actBtn amb full on":"actBtn amb full";
el("btnWhistle").textContent=WHISTLE_ON?I18N[LANG].whistleOn:I18N[LANG].whistleOff;
if(WHISTLE_ON){startTone(3200,false);br("vib",150);}else stopAudio();
}
function toggleScreenLight(){
var ov=el("torchOverlay");
ov.className=ov.className.indexOf("on")>-1?"torchOverlay":"torchOverlay on";
br("vib",30);
}
function callEmergency(){
br("vib",60);
br("open","tel:emergency_services");
}
function sendGpsSms(){
var pos=LAT!==null?(LAT.toFixed(6)+","+LON.toFixed(6)):"GPS_PENDING";
var msg="MARSOS SOS! "+pos+" https://google.com"+pos;
var tel=el("inIceTel").value.replace(/\s+/g,"");
br("vib",60);
br("open","sms:"+tel+"?body="+encodeURIComponent(msg));
}
function saveGpsCache(){
if(LAT===null||LON===null)return;
try{localStorage.setItem("marsos_gps",JSON.stringify({lat:LAT,lon:LON,acc:ACC,alt:ALT}));}catch(e){}
}
function loadGpsCache(){
try{
var d=JSON.parse(localStorage.getItem("marsos_gps")||"null");
if(d&&typeof d.lat==="number"){LAT=d.lat;LON=d.lon;ACC=d.acc;ALT=d.alt;}
}catch(e){}
}
function readNativeGps(){
var raw=br("gps");
if(!raw||typeof raw!=="string")return;
var p=raw.split(",");
if(p.length>=2){
var la=parseFloat(p[0]);
var lo=parseFloat(p[1]);
if(!isNaN(la)&&!isNaN(lo)){
LAT=la;LON=lo;
if(p[2]&&!isNaN(parseFloat(p[2])))ACC=parseFloat(p[2]);
if(p[3]&&!isNaN(parseFloat(p[3])))ALT=parseFloat(p[3]);
saveGpsCache();
updateGpsUi();
}
}
}
function updateGpsUi(){
var t=I18N[LANG];
if(LAT!==null&&LON!==null){
el("gpsCoords").textContent=LAT.toFixed(5)+", "+LON.toFixed(5);
el("gpsDot").className="dot ok";
el("compCoords").textContent=Math.abs(LAT).toFixed(5)+" "+(LAT>=0?"N":"S")+", "+Math.abs(LON).toFixed(5)+" "+(LON>=0?"E":"W");
}
el("gpsAcc").textContent=t.acc+(ACC!==null?Math.round(ACC)+" m":"-- m");
var altStr=t.alt+(ALT!==null?Math.round(ALT)+" m":"-- m");
el("gpsAlt").textContent=altStr;
el("compAlt").textContent=altStr;
}
function refreshGps(){
br("vib",30);
readNativeGps();
if(!navigator.geolocation)return;
navigator.geolocation.getCurrentPosition(function(p){
LAT=p.coords.latitude;
LON=p.coords.longitude;
ACC=p.coords.accuracy;
ALT=p.coords.altitude;
saveGpsCache();
updateGpsUi();
},function(){readNativeGps();},{enableHighAccuracy:true,timeout:10000,maximumAge:0});
}
function copyGps(){
var txt=LAT!==null?(LAT.toFixed(6)+","+LON.toFixed(6)):"0.00000, 0.00000";
br("copy",txt);
br("vib",40);
el("btnCopyGps").textContent=I18N[LANG].copied;
setTimeout(function(){el("btnCopyGps").textContent=I18N[LANG].copyGps;},1500);
}
function updateLockUi(){
var t=I18N[LANG];
var arc=el("ipBearingArc");
if(LOCK_HEAD===null){
el("lockInfo").textContent=t.lockNone;
if(arc)arc.style.display="none";
return;
}
if(arc){
arc.style.display="block";
arc.style.transform="rotate("+LOCK_HEAD+"deg)";
}
var diff=((LOCK_HEAD-DISP_HEAD+540)%360)-180;
var ad=Math.abs(Math.round(diff));
el("lockInfo").textContent=Math.round(LOCK_HEAD)+"o | "+(ad<=3?t.onTarget:(diff>0?t.right+" "+ad+"o":t.left+" "+ad+"o"));
}
function handleOrient(e,isAbs){
if(isAbs)ABS_LOCKED=true;
else if(ABS_LOCKED)return;
var h=null;
if(typeof e.webkitCompassHeading==="number")h=e.webkitCompassHeading;
else if(typeof e.alpha==="number")h=(360-e.alpha)%360;
if(h!==null&&!isNaN(h)){
TARGET_HEAD=(h+360)%360;
if(!HAS_HEAD){DISP_HEAD=TARGET_HEAD;HAS_HEAD=true;}
}
var b=el("ipBubble");
if(b&&typeof e.beta==="number"&&typeof e.gamma==="number"){
var gx=Math.max(-16,Math.min(16,e.gamma*0.6));
var gy=Math.max(-16,Math.min(16,e.beta*0.6));
b.style.transform="translate("+gx+"px,"+gy+"px)";
b.className=(Math.abs(e.beta)<2.5&&Math.abs(e.gamma)<2.5)?"ipBubble flat":"ipBubble";
}
}
function onOrientAbs(e){handleOrient(e,true);}
function onOrientRel(e){handleOrient(e,false);}
function animCompass(){
var diff=((TARGET_HEAD-DISP_HEAD+540)%360)-180;
if(Math.abs(diff)>0.15)DISP_HEAD=(DISP_HEAD+diff*0.12+360)%360;
var degInt=Math.round(DISP_HEAD)%360;
el("compDeg").textContent=degInt;
el("compDir").textContent=I18N[LANG].dirs[Math.round(degInt/45)%8];
el("compDial").style.transform="rotate("+(-DISP_HEAD)+"deg)";
if(LOCK_HEAD!==null)updateLockUi();
requestAnimationFrame(animCompass);
}
function toggleLockDir(){
LOCK_HEAD=LOCK_HEAD===null?Math.round(DISP_HEAD)%360:null;
el("btnLockDir").textContent=LOCK_HEAD===null?I18N[LANG].lockBtn:I18N[LANG].unlockBtn;
el("btnLockDir").className=LOCK_HEAD===null?"smBtn":"smBtn act";
br("vib",45);
updateLockUi();
}
function calibCompass(){
br("vib",50);
HAS_HEAD=false;
ABS_LOCKED=false;
window.removeEventListener("deviceorientationabsolute",onOrientAbs,true);
window.removeEventListener("deviceorientation",onOrientRel,true);
window.addEventListener("deviceorientationabsolute",onOrientAbs,true);
window.addEventListener("deviceorientation",onOrientRel,true);
}
function saveMed(){
localStorage.setItem("marsos_med",JSON.stringify({blood:el("inBlood").value,allergy:el("inAllergy").value,name:el("inName").value,iceName:el("inIceName").value,iceTel:el("inIceTel").value}));
}
function loadMed(){
try{
var d=JSON.parse(localStorage.getItem("marsos_med")||"null");
if(!d)return;
if(d.blood)el("inBlood").value=d.blood;
if(d.allergy)el("inAllergy").value=d.allergy;
if(d.name)el("inName").value=d.name;
if(d.iceName)el("inIceName").value=d.iceName;
if(d.iceTel)el("inIceTel").value=d.iceTel;
}catch(e){}
}
function callIce(){
var tel=el("inIceTel").value.replace(/\s+/g,"");
if(!tel)return;
br("vib",60);
br("open","tel:"+tel);
}
function renderCheck(){
var box=el("checkList");
if(!box)return;
box.innerHTML="";
var arr=I18N[LANG].items;
var st={};
try{st=JSON.parse(localStorage.getItem("marsos_chk")||"{}");}catch(e){}
var i;
for(i=0;i<arr.length;i++){
(function(idx){
var ok=!!st["i"+idx];
var row=document.createElement("div");
row.className="chkItem"+(ok?" done":"");
var s1=document.createElement("span");
s1.textContent=arr[idx];
var s2=document.createElement("span");
s2.textContent=ok?"[OK]":"[ ]";
row.appendChild(s1);
row.appendChild(s2);
row.onclick=function(){toggleChk(idx);};
box.appendChild(row);
})(i);
}
}
function toggleChk(idx){
var st={};
try{st=JSON.parse(localStorage.getItem("marsos_chk")||"{}");}catch(e){}
st["i"+idx]=!st["i"+idx];
localStorage.setItem("marsos_chk",JSON.stringify(st));
br("vib",25);
renderCheck();
}
function updateBat(){
var b=br("bat");
if(b!==null)el("batTxt").textContent=b+"%";
}
window.onload=function(){
loadMed();
loadGpsCache();
setLang(localStorage.getItem("marsos_lang")||"tr");
calibCompass();
requestAnimationFrame(animCompass);
refreshGps();
updateBat();
setInterval(updateBat,15000);
setInterval(readNativeGps,8000);
if(navigator.geolocation){
navigator.geolocation.watchPosition(function(p){
LAT=p.coords.latitude;
LON=p.coords.longitude;
ACC=p.coords.accuracy;
ALT=p.coords.altitude;
saveGpsCache();
updateGpsUi();
},function(){readNativeGps();},{enableHighAccuracy:true,maximumAge:5000});
}
};
