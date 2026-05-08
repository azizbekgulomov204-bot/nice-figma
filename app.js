const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
const input = document.getElementById("textInput");
const button = document.getElementById("transformBtn");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 3500;
const centerX = canvas.width / 2;
const centerY = canvas.height / 2 - 100;
const sphereRadius = 180;

class Particle {
  constructor(x, y) {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.tx = x;
    this.ty = y;
    this.size = 1.5;
  }

  update() {
    this.x += (this.tx - this.x) * 0.05;
    this.y += (this.ty - this.y) * 0.05;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,255,255,0.9)";
    ctx.shadowColor = "#00ffff";
    ctx.shadowBlur = 8;
    ctx.fill();
  }
}

function createSphere() {
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * sphereRadius;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    particles.push(new Particle(x, y));
  }
}

function createText(text) {
  const tempCanvas = document.createElement("canvas");
  const tempCtx = tempCanvas.getContext("2d");
  tempCanvas.width = canvas.width;
  tempCanvas.height = canvas.height;

  let fontSize = 180;
  tempCtx.fillStyle = "white";
  tempCtx.textAlign = "center";
  tempCtx.font = `bold ${fontSize}px Arial`;
  tempCtx.fillText(text, centerX, centerY);

   const imageData = tempCtx.getImageData(0, 0, canvas.width, canvas.height).data;
  let points = [];

  for (let y = 0; y < canvas.height; y += 6) {
    for (let x = 0; x < canvas.width; x += 6) {
      const index = (y * canvas.width + x) * 4;
      if (imageData[index + 3] > 128) {
        points.push({ x, y });
      }
    }
  }

  for (let i = 0; i < particles.length; i++) {
    if (points[i]) {
      particles[i].tx = points[i].x;
      particles[i].ty = points[i].y;
    } else {
      particles[i].tx = Math.random() * canvas.width;
      particles[i].ty = Math.random() * canvas.height;
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let particle of particles) {
    particle.update();
    particle.draw();
  }
  requestAnimationFrame(animate);
}

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text) createText(text);
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const text = input.value.trim();
    if (text) createText(text);
  }
});

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createSphere();
});

createSphere();
animate();