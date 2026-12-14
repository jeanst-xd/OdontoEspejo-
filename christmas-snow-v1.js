(() => {
  if (window.__xmasSnowInit) return;
  window.__xmasSnowInit = true;

  const canvas = document.createElement('canvas');
  canvas.id = 'xmasSnowCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
  document.documentElement.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const flakes = [];
  const COUNT = 75;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < COUNT; i++) {
    flakes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * 3.2,
      vy: 0.6 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.6,
      alpha: 0.45 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2
    });
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.phase += 0.015;
      f.x += f.vx + Math.sin(f.phase) * 0.35;
      f.y += f.vy;

      if (f.y > h + 6) {
        f.y = -6;
        f.x = Math.random() * w;
      }
      if (f.x > w + 6) f.x = -6;
      if (f.x < -6) f.x = w + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
