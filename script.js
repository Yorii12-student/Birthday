
const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const envelope = document.getElementById("envelope");

// Open birthday letter
openBtn.addEventListener("click", function() {
    letter.classList.add("show");
    envelope.innerHTML = "💜";
    openBtn.textContent = "Your Letter is Open! 💗";

    openBtn.disabled = true;

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Floating violet hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";

    const hearts = ["💜", "💜", "💟", "♥", "🪻"];

    heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);

// Floating sparkles
function createSparkle() {
    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";
    sparkle.textContent = "✨";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = "18px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

setInterval(createSparkle, 1000);
