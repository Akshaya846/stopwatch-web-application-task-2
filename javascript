let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function stopwatch(){

ms++;

if(ms==100){
sec++;
ms=0;
}

if(sec==60){
min++;
sec=0;
}

if(min==60){
hr++;
min=0;
}

let h = hr<10 ? "0"+hr : hr;
let m = min<10 ? "0"+min : min;
let s = sec<10 ? "0"+sec : sec;
let milli = ms<10 ? "0"+ms : ms;

display.innerHTML =
`${h} : ${m} : ${s} : ${milli}`;

}

document.getElementById("start").onclick=function(){

if(timer!==null)
return;

timer=setInterval(stopwatch,10);

};

document.getElementById("pause").onclick=function(){

clearInterval(timer);
timer=null;

};

document.getElementById("reset").onclick=function(){

clearInterval(timer);
timer=null;

hr=0;
min=0;
sec=0;
ms=0;

display.innerHTML="00 : 00 : 00 : 000";

laps.innerHTML="";

};

document.getElementById("lap").onclick=function(){

if(timer!==null){

let li=document.createElement("li");

li.innerHTML=display.innerHTML;

laps.appendChild(li);

}

};