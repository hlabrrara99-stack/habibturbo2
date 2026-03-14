/* زر شراء يفتح الانستغرام */
function buy(){
    window.open("https://www.instagram.com/habib_turbo/");
}

/* particles */
let canvas=document.getElementById("particles");
let ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

for(let i=0;i<70;i++){
    particles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:2
    })
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle="#ff00ff";
        ctx.fill();
        p.y+=0.3;
        if(p.y>canvas.height)p.y=0;
    })
    requestAnimationFrame(draw);
}

draw();