let compliments = [

"Ты самая добрая и заботливая!",
"Ты самая красивая!",
"Ты делаешь этот мир лучше!",
"Твоя улыбка делает день ярче!",
"Ты вдохновляешь всех вокруг!",
"Ты невероятная!",
"Пусть каждый день приносит тебе радость!",
"Пусть счастье всегда будет рядом!",
"Ты самая замечательная!",
"Спасибо за твою доброту и тепло!"

];

let wishes = [

"Желаю счастья, здоровья и много улыбок!",
"Пусть каждый день будет наполнен радостью!",
"Пусть мечты обязательно сбываются!",
"Пусть жизнь будет яркой и прекрасной!",
"Пусть каждый день приносит вдохновение!"

];

function generate() {

let name = document.getElementById("name").value;
let role = document.getElementById("role").value;

let compliment = compliments[Math.floor(Math.random()*compliments.length)];
let wish = wishes[Math.floor(Math.random()*wishes.length)];

let message = `🌷 С 8 Марта, ${role} ${name}! 🌷 
${compliment}
${wish}`;

let output = document.getElementById("output");
output.innerText = message;
output.classList.add("show");

createConfetti();
createHearts();

}

function createConfetti(){

for(let i=0;i<40;i++){

let conf = document.createElement("div");
conf.className="confetti";

conf.style.left=Math.random()*window.innerWidth+"px";
conf.style.backgroundColor = `hsl(${Math.random()*360},70%,60%)`;

conf.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(conf);

setTimeout(()=>{conf.remove()},5000);

}

}

function createHearts(){

for(let i=0;i<15;i++){

let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="💖";

heart.style.left=Math.random()*window.innerWidth+"px";
heart.style.fontSize=(Math.random()*20+20)+"px";
heart.style.animationDuration=(Math.random()*3+3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{heart.remove()},6000);

}

}