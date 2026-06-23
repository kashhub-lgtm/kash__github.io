// Rose Petals

for(let i=0;i<25;i++){

    let petal=document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML="🌹";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=
    (5+Math.random()*8)+"s";

    petal.style.fontSize=
    (18+Math.random()*20)+"px";

    document.body.appendChild(petal);
}document.addEventListener("click", function() {
    let music = document.getElementById("bgMusic");
    if (music) {
        music.play();
    }
}, { once: true });
setInterval(() => {

let heart = document.createElement("div");

heart.innerHTML = "💗";

heart.style.position = "absolute";
heart.style.left = Math.random()*100+"vw";
heart.style.bottom = "-20px";
heart.style.fontSize = "25px";

heart.style.animation =
"floatUp 6s linear forwards";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},6000);

},1200);function showMessage(){

let msg = document.getElementById("surprise");

msg.style.display = "block";

msg.style.animation = "fadeIn 2s ease";

}document.addEventListener("click", function() {

    let music = document.getElementById("bgMusic");

    if (music) {
        music.play();
        localStorage.setItem("musicStarted", "yes");
    }

}, { once: true });