var CARD_KEY="marsos_card_v1";
var sosTimer=null;
var flashTimer=null;
var whistleTimer=null;
var morseTimer=null;
var MORSE_MAP={
"A":".-","B":"-...","C":"-.-.","D":"-..","E":".","F":"..-.","G":"--.","H":"....",
"I":"..","J":".---","K":"-.-","L":".-..","M":"--","N":"-.","O":"---","P":".--.",
"Q":"--.-","R":".-.","S":"...","T":"-","U":"..-","V":"...-","W":".--","X":"-..-",
"Y":"-.--","Z":"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-",
"5":".....","6":"-....","7":"--...","8":"---..","9":"----."
};
function ge(id){return document.getElementById(id);}
function hasBridge(){return typeof window.MarsosBridge!=="undefined"&&window.MarsosBridge!==null;}
function bVib(ms){if(hasBridge()&&window.MarsosBridge.vib){try{window.MarsosBridge.vib(parseInt(ms,10)||150);}catch(e){}}}
function bBeep(){if(hasBridge()&&window.MarsosBridge.beep){try{window.MarsosBridge.beep();}catch(e){}}}
function bCopy(txt){
if(hasBridge()&&window.MarsosBridge.copy){try{window.MarsosBridge.copy(String(txt));return;}catch(e){}}
if(navigator.clipboard&&navigator.clipboard.writeText){try{navigator.clipboard.writeText(String(txt));}catch(e){}}
}
function bBat(){
if(hasBridge()&&window.MarsosBridge.bat){try{return parseInt(window.MarsosBridge.bat(),10);}catch(e){}}
return 100;
}
function bOpen(u){
if(!u)return;
if(hasBridge()&&window.MarsosBridge.open){try{window.MarsosBridge.open(String(u));return;}catch(e){}}
try{window.open(String(u),"_blank");}catch(e){}
}
function showToast(msg){
var t=ge("toastBox");
if(!t)return;
t.textContent=String(msg||"");
t.className="toast show";
setTimeout(function(){t.className="toast";},2200);
}
function pad2(n){return n<10?"0"+n:""+n;}
function updateClockAndBat(){
var d=new Date();
var sb=ge("statusBar");
if(sb)sb.textContent="SAAT "+pad2(d.getHours())+":"+pad2(d.getMinutes())+" | PIL %"+bBat();
}
function textToMorse(txt){
var up=String(txt||"").toUpperCase();
var out=[];
for(var i=0;i<up.length;i++){
var ch=up.charAt(i);
if(ch===" ")out.push("/");
else if(MORSE_MAP[ch])out.push(MORSE_MAP[ch]);
}
return out.length?out.join(" "):"... --- ...";
}
function stopAllSignals(){
if(sosTimer){clearTimeout(sosTimer);sosTimer=null;}
if(morseTimer){clearTimeout(morseTimer);morseTimer=null;}
var btn=ge("btnAutoSos");
var bdg=ge("sosBadge");
if(btn){btn.textContent="SOS BASLAT";btn.className="btn-sos";}
if(bdg){bdg.textContent="HAZIR";bdg.className="badge-live";}
document.body.style.background="#000000";
}
function playMorseSequence(code,loopFlag,onDone){
var idx=0;
function step(){
if(idx>=code.length){
document.body.style.background="#000000";
if(loopFlag){
sosTimer=setTimeout(function(){playMorseSequence(code,true,onDone);},900);
}else if(onDone){onDone();}
return;
}
var sym=code.charAt(idx);
idx++;
var useSnd=ge("chkSound").checked;
var useVib=ge("chkVib").checked;
var useFls=ge("chkFlash").checked;
if(sym==="."){
if(useSnd)bBeep();
if(useVib)bVib(140);
if(useFls)document.body.style.background="#ff2e4c";
sosTimer=setTimeout(function(){
document.body.style.background="#000000";
sosTimer=setTimeout(step,160);
},180);
}else if(sym==="-"){
if(useSnd){bBeep();setTimeout(bBeep,220);}
if(useVib)bVib(460);
if(useFls)document.body.style.background="#ffffff";
sosTimer=setTimeout(function(){
document.body.style.background="#000000";
sosTimer=setTimeout(step,180);
},480);
}else{
sosTimer=setTimeout(step,320);
}
}
step();
}
function toggleAutoSos(){
if(sosTimer){
stopAllSignals();
showToast("SOS sinyali durduruldu");
return;
}
stopAllSignals();
var btn=ge("btnAutoSos");
var bdg=ge("sosBadge");
if(btn){btn.textContent="SOS DURDUR";btn.className="btn-sos running";}
if(bdg){bdg.textContent="YAYINDA";bdg.className="badge-live active";}
playMorseSequence("... --- ...",true,null);
}
function startWhistle(){
if(whistleTimer)return;
bBeep();
bVib(300);
whistleTimer=setInterval(function(){bBeep();bVib(280);},320);
}
function stopWhistle(){
if(whistleTimer){clearInterval(whistleTimer);whistleTimer=null;}
}
function openFlash(mode){
closeFlash();
var ov=ge("flashOverlay");
var tx=ge("flashText");
if(!ov)return;
if(mode==="white"){
ov.className="flash-screen open";
if(tx)tx.textContent="ACIL DURUM FENERI";
}else{
ov.className="flash-screen open red";
if(tx)tx.textContent="KIRMIZI CAKAR SINYALI";
var flip=false;
flashTimer=setInterval(function(){
flip=!flip;
ov.className=flip?"flash-screen open":"flash-screen open red";
},260);
}
}
function closeFlash(){
if(flashTimer){clearInterval(flashTimer);flashTimer=null;}
var ov=ge("flashOverlay");
if(ov)ov.className="flash-screen";
}
function loadCard(){
try{
var raw=localStorage.getItem(CARD_KEY);
if(!raw)return;
var c=JSON.parse(raw);
if(c.name)ge("cName").value=c.name;
if(c.blood)ge("cBlood").value=c.blood;
if(c.phone)ge("cPhone").value=c.phone;
if(c.note)ge("cNote").value=c.note;
}catch(e){}
}
function saveCard(){
var c={
name:ge("cName").value.trim(),
blood:ge("cBlood").value,
phone:ge("cPhone").value.trim(),
note:ge("cNote").value.trim()
};
try{localStorage.setItem(CARD_KEY,JSON.stringify(c));}catch(e){}
bVib(80);
showToast("Kimlik karti kaydedildi!");
}
function switchTab(tabId){
var views=document.querySelectorAll(".tab-view");
var btns=document.querySelectorAll(".nav-btn");
var i;
for(i=0;i<views.length;i++)views[i].className=(views[i].id===tabId)?"tab-view active":"tab-view";
for(i=0;i<btns.length;i++)btns[i].className=(btns[i].getAttribute("data-tab")===tabId)?"nav-btn active":"nav-btn";
}
document.addEventListener("click",function(e){
var t=e.target;
if(t.getAttribute("data-tab")){switchTab(t.getAttribute("data-tab"));return;}
if(t.id==="btnAutoSos"){toggleAutoSos();return;}
if(t.id==="btnWhiteFlash"){openFlash("white");return;}
if(t.id==="btnRedFlash"){openFlash("red");return;}
if(t.id==="btnCloseFlash"){closeFlash();return;}
if(t.id==="btnSaveCard"){saveCard();return;}
if(t.id==="btnCallIce"){
var ph=ge("cPhone").value.replace(/\s+/g,"");
if(!ph){showToast("Once yakin telefonu girin!");return;}
bOpen("tel:"+ph);
return;
}
if(t.id==="btnCopyCard"){
var info="ACIL KIMLIK - Ad: "+ge("cName").value+" | Kan: "+ge("cBlood").value+" | Yakin: "+ge("cPhone").value+" | Not: "+ge("cNote").value;
bCopy(info);
bVib(70);
showToast("Kimlik bilgisi kopyalandi!");
return;
}
if(t.id==="btnSendMorse"){
stopAllSignals();
var code=textToMorse(ge("morseInput").value);
ge("morsePreview").textContent=code;
showToast("Mors sinyali gonderiliyor...");
playMorseSequence(code,false,function(){showToast("Mors yayini tamamlandi");});
return;
}
if(t.id==="btnStopMorse"){
stopAllSignals();
showToast("Yayin durduruldu");
return;
}
});
document.addEventListener("input",function(e){
if(e.target&&e.target.id==="morseInput"){
ge("morsePreview").textContent=textToMorse(e.target.value);
}
});
var wBtn=ge("btnWhistle");
if(wBtn){
wBtn.addEventListener("touchstart",function(e){e.preventDefault();startWhistle();});
wBtn.addEventListener("touchend",function(e){e.preventDefault();stopWhistle();});
wBtn.addEventListener("mousedown",startWhistle);
wBtn.addEventListener("mouseup",stopWhistle);
wBtn.addEventListener("mouseleave",stopWhistle);
}
loadCard();
updateClockAndBat();
setInterval(updateClockAndBat,5000);
