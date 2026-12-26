// The hit in the opening: study icons fly in from the right, strike the logo and crumble into dust.
// Drawn on a canvas because each icon breaks into a few hundred grains.
const SIZE = 48; // the icons' own grid
const GAP = 95; // ms between icons
const TRAVEL = 420; // ms from the right edge to the logo
const CRUMBLE = 150; // ms for an icon to be ground away against the logo

function sprite(icon, r, dpr) {
  const c = document.createElement('canvas');
  c.width = c.height = Math.ceil(r * 2 * dpr);
  const x = c.getContext('2d');
  x.scale(dpr, dpr);
  x.fillStyle = icon.c ? '#fb9b50' : '#193a6f';
  x.beginPath();
  x.arc(r, r, r, 0, Math.PI * 2);
  x.fill();
  const k = (r * 1.12) / SIZE;
  x.translate(r - (SIZE / 2) * k, r - (SIZE / 2) * k);
  x.scale(k, k);
  x.strokeStyle = icon.c ? '#0e1a30' : '#f5f1ea';
  x.lineWidth = 2.6;
  x.lineCap = x.lineJoin = 'round';
  icon.d.forEach((d) => x.stroke(new Path2D(d)));
  return { c, data: x.getImageData(0, 0, c.width, c.height) };
}

// Splits a sprite into grains, sorted left to right so they come loose at the contact edge first.
function split({ c, data }, r, dpr) {
  const grains = [];
  const step = Math.max(2, Math.round(2.8 * dpr));
  for (let x = 0; x < c.width; x += step) {
    for (let y = 0; y < c.height; y += step) {
      const i = (y * c.width + x) * 4;
      if (data.data[i + 3] > 120) grains.push({ x: x / dpr - r, y: y / dpr - r, fill: `rgb(${data.data[i]},${data.data[i + 1]},${data.data[i + 2]})` });
    }
  }
  return grains;
}

const rand = (a, b) => a + Math.random() * (b - a);

/**
 * `box` is the logo's rect on the canvas. `onKnock(px)` moves the logo sideways.
 * `onLast` fires just after the last strike; dust keeps falling after that. Returns a stop function.
 */
export function strike({ canvas, box, icons, onKnock, onLast }) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const em = box.width / 10;
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;
  const r = Math.max(21, em * 1.45);
  const shots = icons.map((icon, i) => {
    const s = sprite(icon, r, dpr);
    // `hx`/`hy`: where on the logo this one lands, in tenths of the logo's width from its centre.
    return { s, grains: split(s, r, dpr), plane: cx + icon.hx * em, y: cy + icon.hy * em, at: i * GAP, next: 0, hit: false };
  });
  const dust = [];
  let pos = 0;
  let vel = 0;
  let rest = 0;
  let ended = false;
  let start = 0;
  let last = 0;
  let raf = 0;

  const frame = (now) => {
    start ||= now;
    const dt = Math.min(0.033, (now - (last || now)) / 1000);
    last = now;
    const t = now - start;
    ctx.clearRect(0, 0, w, h);

    let busy = false;
    shots.forEach((s, i) => {
      const age = t - s.at;
      if (s.done) return;
      busy = true;
      if (age < 0) return;
      const from = w + r;
      const touch = s.plane + r;
      const plane = s.plane + (ended ? 0 : pos);
      if (age < TRAVEL) {
        const x = from + (touch - from) * (age / TRAVEL);
        ctx.drawImage(s.s.c, x - r, s.y - r, r * 2, r * 2);
        return;
      }
      if (!s.hit) {
        s.hit = true;
        vel -= em * (i === shots.length - 1 ? 22 : 11);
        rest -= em * 0.09;
      }
      // Ground down: whatever has been pushed past the contact line has come loose as dust.
      const p = Math.min(1, (age - TRAVEL) / CRUMBLE);
      const x = touch - r * 2 * p;
      while (s.next < s.grains.length && (p === 1 || x + s.grains[s.next].x <= plane)) {
        const g = s.grains[s.next++];
        const back = Math.random() < 0.7;
        dust.push({
          x: Math.max(plane, x + g.x), y: s.y + g.y, fill: g.fill, size: rand(1.4, 3.1), age: 0, life: rand(0.45, 1.15),
          vx: back ? rand(20, 330) : -rand(40, 260), vy: g.y * rand(2, 9) + rand(-90, 90),
        });
      }
      if (p === 1) s.done = true;
      else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(plane, 0, w, h);
        ctx.clip();
        ctx.drawImage(s.s.c, x - r, s.y - r * (1 + p * 0.12), r * 2, r * 2 * (1 + p * 0.12));
        ctx.restore();
      }
    });

    if (!ended) {
      vel += (-(pos - rest) * 420 - vel * 24) * dt;
      pos += vel * dt;
      onKnock(pos);
      if (!busy) {
        ended = true;
        onLast(pos);
      }
    }

    const drag = Math.exp(-3.2 * dt);
    let alive = 0;
    for (const d of dust) {
      d.age += dt;
      if (d.age >= d.life) continue;
      dust[alive++] = d;
      d.vx *= drag;
      d.vy = d.vy * drag + 70 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      const left = 1 - d.age / d.life;
      ctx.globalAlpha = Math.min(1, left * 1.6);
      ctx.fillStyle = d.fill;
      const z = d.size * (0.4 + 0.6 * left);
      ctx.fillRect(d.x, d.y, z, z);
    }
    dust.length = alive;
    ctx.globalAlpha = 1;
    if (busy || alive) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
