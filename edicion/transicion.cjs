const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.setContent(`<html><body style="margin:0;background:transparent"><canvas id=c width=1920 height=1080></canvas><script>
  const c = document.getElementById('c').getContext('2d');
  const clamp = x => Math.max(0, Math.min(1, x));
  const io = x => x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x+2, 3)/2;
  const n = 14, pesos = Array.from({length:n}, (_, i) => 1 + i*6/(n-1));
  const tot = pesos.reduce((a,b)=>a+b,0), u = 1920/tot;
  window.draw = (f, N) => {
    c.clearRect(0,0,1920,1080);
    const T = f/(N-1);
    let x = 0;
    pesos.forEach((pw, i) => {
      const w = pw*u + 1, d = i/n*0.2;
      const kin = io(clamp((T - d)/0.32));          // entra desde abajo
      const kout = io(clamp((T - 0.56 - d)/0.36));  // sale hacia arriba
      const y0 = 1080*(1-kin), y1 = 1080*(1-kout);
      if (kin > 0 && y1 > 0) {
        c.fillStyle = '#5454E9'; c.fillRect(x, Math.min(y0,1080), w, Math.max(0, y1 - y0) + (kout>0?0:0));
        // borde amarillo delgado en el frente de la barra
        if (kin < 1) { c.fillStyle = '#E4EB60'; c.fillRect(x, y0, w, 10); }
        if (kout > 0 && kout < 1) { c.fillStyle = '#E4EB60'; c.fillRect(x, y1 - 10, w, 10); }
      }
      x += pw*u;
    });
  };
  </script></body></html>`);
  const N = 36;
  for (let f = 0; f < N; f++) {
    await p.evaluate(([f, N]) => window.draw(f, N), [f, N]);
    await p.screenshot({ path: `/home/user/clips/stinger/s${String(f).padStart(3,'0')}.png`, omitBackground: true });
  }
  await b.close();
})();
