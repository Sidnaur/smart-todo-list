/* ==========================================================================
   Falling snow for the page header
   Usage: add <script src="snow.js"></script> after the header (or at the end
   of <body>). No changes to the header markup are needed.
   ========================================================================== */
(function () {
  const header = document.querySelector('header');
  if (!header) return;

  // Respect users who prefer less motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Styles: snow sits behind the header content, never blocks clicks
  const style = document.createElement('style');
  style.textContent = `
    header { position: relative; overflow: hidden; }
    header > *:not(.snow) { position: relative; z-index: 1; }
    header > .snow {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  const canvas = document.createElement('canvas');
  canvas.className = 'snow';
  canvas.setAttribute('aria-hidden', 'true');
  header.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, flakes = [];

  function makeFlake(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -10,
      r: Math.random() * 2.2 + 0.8,            // radius
      speed: Math.random() * 0.8 + 0.4,        // fall speed
      drift: Math.random() * 0.6 + 0.2,        // sway width
      phase: Math.random() * Math.PI * 2,      // sway offset
      alpha: Math.random() * 0.5 + 0.4
    };
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = header.clientWidth;
    h = header.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Flake count scales with header area
    const count = Math.round((w * h) / 4500);
    while (flakes.length < count) flakes.push(makeFlake(true));
    flakes.length = count;
  }

  let t = 0;
  function frame() {
    t += 0.01;
    ctx.clearRect(0, 0, w, h);

    for (const f of flakes) {
      f.y += f.speed;
      f.x += Math.sin(t + f.phase) * f.drift;

      if (f.y > h + 10) Object.assign(f, makeFlake(false));
      if (f.x > w + 10) f.x = -10;
      if (f.x < -10) f.x = w + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  resize();
  new ResizeObserver(resize).observe(header);
  requestAnimationFrame(frame);
})();