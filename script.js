(function () {
    emailjs.init("9PjhFZBfByVMwfyOX"); // 🔴 replace
})();

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

/* Confetti setup */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confetti = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti() {
    confetti = [];
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: -20,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: `hsl(${Math.random() * 360}, 100%, 70%)`
        });
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach((c, i) => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.fill();

        c.y += c.d;
        if (c.y > canvas.height) confetti.splice(i, 1);
    });

    if (confetti.length) {
        requestAnimationFrame(animateConfetti);
    }
}

/* Form submission */
form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "Sending… ✨";

    emailjs.sendForm(
        "service_uogsax1",   // 🔴 replace
        "template_bz4bnnc",  // 🔴 replace
        this
    ).then(() => {
        status.textContent = "Message sent! 🎉 We’ll be in touch soon!";
        form.reset();
        launchConfetti();
    }).catch(() => {
        status.textContent = "Oops! Something went wrong 😢";
    });
});
