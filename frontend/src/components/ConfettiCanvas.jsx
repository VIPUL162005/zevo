import { useEffect, useRef } from 'react';

function random(min, max) { return Math.random() * (max - min) + min; }

export default function ConfettiCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#E8A020', '#f5b030', '#3DBE6E', '#5599FF', '#FF6B6B', '#F5F5F5'];
    const particles = Array.from({ length: 120 }, () => ({
      x: random(0, canvas.width),
      y: random(-200, 0),
      size: random(5, 12),
      color: colors[Math.floor(random(0, colors.length))],
      speed: random(2, 5),
      angle: random(0, Math.PI * 2),
      spin: random(-0.08, 0.08),
      sway: random(-0.5, 0.5),
    }));

    let animId;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y += p.speed;
        p.x += Math.sin(p.angle) * p.sway;
        p.angle += 0.02;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin * p.y * 0.05);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
        ctx.restore();
        if (p.y > canvas.height + 20) {
          p.y = random(-200, -20);
          p.x = random(0, canvas.width);
        }
      });
      animId = requestAnimationFrame(draw);
    }
    draw();

    const timer = setTimeout(() => cancelAnimationFrame(animId), 4500);
    return () => { cancelAnimationFrame(animId); clearTimeout(timer); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        zIndex: 9999, opacity: 0.85,
        animation: 'fadeIn 0.3s ease',
      }}
    />
  );
}
