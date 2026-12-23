// Ninsoare liniștită pe un canvas 2D, limitată la 60 de cadre pe secundă și oprită când fila e ascunsă.
export function snow(cv) {
  const g = cv.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const d = dot.getContext("2d"), grd = d.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, "#fff"); grd.addColorStop(.45, "rgba(255,255,255,.85)"); grd.addColorStop(1, "rgba(255,255,255,0)");
  d.fillStyle = grd; d.fillRect(0, 0, 32, 32);
  let W, H, fl = [], next = 0, last = 0, t = 0;
  const size = () => {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    const n = Math.min(130, Math.round(W * H / 11000));
    fl = Array.from({ length: n }, (_, i) => { const z = Math.random() ** 2; return { x: Math.random() * W, y: Math.random() * H, r: 1.3 + z * 4, v: 16 + z * 42, p: i * 2.4, a: .35 + Math.random() * .5 }; });
  };
  const frame = now => {
    requestAnimationFrame(frame);
    if (now < next - 1.5) return;
    next = now - next > 50 ? now + 1000 / 60 : next + 1000 / 60;
    const dt = Math.min(.05, (now - last) / 1000) * (calm.matches ? .6 : 1); last = now; t += dt;
    g.clearRect(0, 0, W, H);
    for (const f of fl) {
      f.y += f.v * dt; f.x += (Math.sin(t * .5 + f.p) * 9 + 5) * dt;
      if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
      if (f.x > W + 8) f.x = -8;
      g.globalAlpha = f.a; g.drawImage(dot, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
  };
  size(); addEventListener("resize", size); requestAnimationFrame(frame);
}
