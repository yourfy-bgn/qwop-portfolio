const canvas = document.getElementById("space-bg");
const ctx = canvas.getContext("2d");

let stars = [];
const numStars = 300;
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let centerX = mouseX;
let centerY = mouseY;

window.addEventListener("mousemove", function(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: (Math.random() - 0.5) * canvas.width,
            y: (Math.random() - 0.5) * canvas.height,
            z: Math.random() * canvas.width
        });
    }
}

createStars();

function animate() {
    centerX += (mouseX - centerX) * 0.03;
    centerY += (mouseY - centerY) * 0.03;
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let star of stars) {
        star.z -= 4;

        if (star.z <= 0) {
            star.x = (Math.random() - 0.5) * canvas.width;
            star.y = (Math.random() - 0.5) * canvas.height;
            star.z = canvas.width;
        }

        // 星の現在位置
        const sx = (star.x / star.z) * canvas.width
                + centerX;

        const sy = (star.y / star.z) * canvas.width
                + centerY;

        // 星の少し後方の位置
        const tailZ = star.z + 30;

        const tx = (star.x / tailZ) * canvas.width
                + centerX;

        const ty = (star.y / tailZ) * canvas.width
                + centerY;

        // 星の大きさ
        const radius = Math.max(0, (1 - star.z / canvas.width) * 2);

        // 光の軌跡を描画
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(sx, sy);
        const gradient = ctx.createLinearGradient(tx, ty, sx, sy);

        gradient.addColorStop(0, "rgba(100, 170, 255, 0)");
        gradient.addColorStop(1, "rgba(230, 245, 255, 1)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = radius;
        if (radius > 0) {
            ctx.stroke();
        }

        // 星本体を描画
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
    }

    requestAnimationFrame(animate);
}
animate();