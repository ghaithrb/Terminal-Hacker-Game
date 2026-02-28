const input = document.getElementById("command-input");
const output = document.getElementById("output");
const timerElement = document.getElementById("timer");
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");

const xpBar = document.getElementById("xp-bar");
const rankText = document.getElementById("rank");

let level = 1;
let xp = 0;

/* ================= TIMER ================= */

let seconds = 0;

setInterval(()=>{
    seconds++;

    let m = Math.floor(seconds/60);
    let s = seconds%60;

    timerElement.textContent =
        (m<10?"0":"")+m+":"+(s<10?"0":"")+s;

},1000);

/* ================= MUSIC ================= */

let playlist = [
"MSC/music1.mp3",
"MSC/music2.mp3",
"MSC/music3.mp3",
"MSC/music4.mp3"
];

let remainingSongs=[...playlist];

function playRandomSong(){

    if(remainingSongs.length===0)
        remainingSongs=[...playlist];

    let index=Math.floor(Math.random()*remainingSongs.length);
    let song=remainingSongs[index];

    remainingSongs.splice(index,1);

    music.src=song;
    music.volume=0.4;
    music.play().catch(()=>{});
}

music.addEventListener("ended",playRandomSong);

document.body.addEventListener("click",()=>{
    playRandomSong();
},{once:true});

/* ================= SOUND EFFECT ================= */

const beep=new Audio("MSC/beep.mp3");
const alertSound=new Audio("MSC/alert.mp3");

function playBeep(){
    beep.currentTime=0;
    beep.play().catch(()=>{});
}

/* ================= PRINT TEXT ================= */

function print(text){

    let block=document.createElement("pre");
    output.appendChild(block);

    let i=0;

    function typing(){
        if(i<text.length){
            block.textContent+=text[i];
            i++;
            setTimeout(typing,6);
        }
    }

    typing();
    output.scrollTop=output.scrollHeight;
}

/* ================= XP + RANK ================= */

const ranks=[
"Rookie",
"Hacker Novice",
"Cyber Warrior",
"Elite Hacker",
"Shadow Master"
];

function addXP(){

    xp+=10;

    xpBar.style.width=(xp/200)*100+"%";

    let rankIndex=Math.min(Math.floor(xp/50),ranks.length-1);
    rankText.textContent="Rank: "+ranks[rankIndex];
}

/* ================= SECURITY ================= */

function isValidPublicIP(ip){

    let regex=/^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

    if(!regex.test(ip)) return false;

    if(
        ip.startsWith("10.") ||
        ip.startsWith("192.168.") ||
        ip.startsWith("127.")
    ) return false;

    return true;
}

/* ================= MISSIONS ================= */

const missions=[

{desc:"Mission 1: ping 127.0.0.1",check:c=>c==="ping 127.0.0.1",
exec:()=>`Reply from 127.0.0.1 time<1ms`},

{desc:"Mission 2: ls",check:c=>c==="ls",
exec:()=>`secrets/\nnotes.txt\naccess.log`},

{desc:"Mission 3: nmap public IP",check:c=>{
let p=c.toLowerCase().split(" ");
return p[0]==="nmap" && p.length===2 && isValidPublicIP(p[1]);
},
exec:c=>{
let ip=c.split(" ")[1];
return `Scanning ${ip}\n22 open ssh\n80 open http\n443 open https`;
}},

{desc:"Mission 20: FINAL BOSS — breach core",check:c=>c==="breach core",
exec:()=>{
document.body.style.color="red";
document.body.style.textShadow="0 0 20px red";

alertSound.play();

return `
🔥 CORE SECURITY SYSTEM DOWN 🔥
Legendary Hacker Completed
`;
}}

];

/* ================= GAME ENGINE ================= */

input.addEventListener("keydown",e=>{

if(e.key==="Enter"){

let cmd=input.value.trim();

print("GhaithRiabi@legend:~$ "+cmd);
playBeep();

let mission=missions[level-1];

if(mission && mission.check(cmd)){

print(mission.exec(cmd));
addXP();
level++;

if(level>missions.length){
print("🏆 YOU ARE LEGENDARY HACKER");
input.disabled=true;
return;
}

setTimeout(()=>{
print("\n"+missions[level-1].desc);
},500);

}else{
print("Command failed.");
}

input.value="";
}
});

/* ================= START ================= */

print("Initializing Legendary Terminal...");
setTimeout(()=>print(missions[0].desc),800);