(function () {
const header=document.querySelector('#page-header');
if(!header)return;
  const canvas = document.createElement('canvas');

  canvas.style.position = 'absolute';
  canvas.style.left = '0';
  canvas.style.top = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '2';
header.style.position='relative';
header.style.overflow='hidden';

  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const petals = [];
  const count = window.innerWidth < 768 ? 30 : 60;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  class Petal {
    constructor() {
      this.reset(true);
    }

    reset(initial) {
      this.x = random(0, width);
      this.y = initial ? random(0, height) : -20;
      this.size = random(8, 16);
      this.speedY = random(0.8, 2);
      this.speedX = random(-0.5, 0.5);
      this.angle = random(0, Math.PI * 2);
      this.angleSpeed = random(-0.02, 0.02);
      this.opacity = random(0.45, 0.85);
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.y / 50) * 0.4;
      this.angle += this.angleSpeed;

      if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.scale(1, Math.cos(this.angle * 0.7));
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#ff8fab';

      const s = this.size;

      ctx.beginPath();
      ctx.moveTo(0, s * 0.85);

      ctx.bezierCurveTo(
        s * 0.75, s * 0.35,
        s * 0.72, -s * 0.55,
        s * 0.12, -s * 0.82
      );

      ctx.quadraticCurveTo(
        0, -s * 0.62,
        -s * 0.12, -s * 0.82
      );

      ctx.bezierCurveTo(
        -s * 0.72, -s * 0.55,
        -s * 0.75, s * 0.35,
        0, s * 0.85
      );

      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 145, 175, 0.35)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.quadraticCurveTo(
        s * 0.08, 0,
        0, -s * 0.55
      );
      ctx.stroke();

      ctx.restore();
    }
  }

  for (let i = 0; i < count; i++) {
    petals.push(new Petal());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    petals.forEach(petal => {
      petal.update();
      petal.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
})();