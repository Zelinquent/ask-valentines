const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let yesSize = 12;
let confettiPieces = [];

// YES CLICK
yesBtn.addEventListener("click", () => {
    launchConfetti();
    document.querySelector(".container").innerHTML =
        "<h1>YAYYY I LOVE YOU MY GORGEOUS MIKAELA ANGELIA AVELINO GOLLOSO!!!!</h1>";
});

// NO RUNS AWAY
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    yesSize += 2;
    yesBtn.style.fontSize = yesSize + "px";
});

// FLOATING PIXEL HEARTS
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("pixel-flower");
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 500);

// CONFETTI SYSTEM
function launchConfetti() {
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 8,
            speed: Math.random() * 3 + 2,
            color: ["red", "yellow", "green", "blue"][Math.floor(Math.random()*4)]
        });
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p, i) => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        p.y += p.speed;

        if (p.y > canvas.height) {
            confettiPieces.splice(i, 1);
        }
    });
    if (confettiPieces.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

