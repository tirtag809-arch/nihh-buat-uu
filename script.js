// Loading Screen
window.onload = () => {
    setTimeout(() => {
        document.querySelector(".loading").style.opacity = "0";

        setTimeout(() => {
            document.querySelector(".loading").style.display = "none";
        },1000);

    },2000);
};

// Typing Effect
const text =
"Hai Princess... 🤍";

let i = 0;

function typing(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typing,80);

    }

}

setTimeout(typing,2200);

// Tombol lanjut
const nextBtn = document.getElementById("nextBtn");

nextBtn.onclick = () => {

document.querySelector(".container").style.display="none";

document.getElementById("story").style.display="flex";

}

// Tombol pertanyaan

document.getElementById("questionBtn").onclick=()=>{

document.getElementById("story").style.display="none";

document.getElementById("question").style.display="flex";

}

// Tombol YES

document.getElementById("yes").onclick=()=>{

document.getElementById("question").style.display="none";

document.getElementById("success").style.display="flex";

confetti();

}

// Tombol NO Kabur

const noBtn=document.getElementById("no");

noBtn.addEventListener("mouseover",()=>{

const x=Math.random()*70;

const y=Math.random()*70;

noBtn.style.position="absolute";

noBtn.style.left=x+"%";

noBtn.style.top=y+"%";

});

// Hati Berjatuhan

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(Math.random()*4+4)+"s";

heart.style.fontSize=(Math.random()*20+20)+"px";

document.querySelector(".hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

},500);

// Confetti

function confetti(){

const canvas=document.getElementById("confetti");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

const pieces=[];

for(let i=0;i<180;i++){

pieces.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height-canvas.height,

r:Math.random()*8+4,

d:Math.random()*80,

color:`hsl(${Math.random()*360},100%,60%)`

});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

pieces.forEach(p=>{

ctx.beginPath();

ctx.fillStyle=p.color;

ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

ctx.fill();

});

update();

requestAnimationFrame(draw);

}

function update(){

pieces.forEach(p=>{

p.y+=4;

if(p.y>canvas.height){

p.y=-20;

}

});

}

draw();

}