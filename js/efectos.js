// Efectos de sonido y luz: acierto, fallo, pulsar botones y victoria cada 5 aciertos seguidos. El altavoz 🔊/🔇 los apaga.
const Efectos = (() => {
  const CLAVE = "deutschavi_efectos";
  const activo = () => { try { return localStorage.getItem(CLAVE) !== "off"; } catch (e) { return true; } };
  let ctx = null;
  const audio = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended" && ctx.resume) ctx.resume();
    return ctx;
  };
  const tono = (f, t, d, tipo = "sine", vol = 0.3, destino) => {
    const c = ctx, o = c.createOscillator(), v = c.createGain();
    o.type = tipo; o.frequency.value = f;
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.015); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(v); v.connect(destino || c.destination); o.start(t); o.stop(t + d + 0.05);
  };
  const seguro = (fn) => { if (!activo()) return; try { audio(); fn(ctx.currentTime + 0.02); } catch (e) { /* sin audio */ } };

  const clic = () => seguro((t) => { tono(640, t, 0.1, "triangle", 0.25); tono(960, t + 0.04, 0.08, "triangle", 0.12); });
  const acierto = () => seguro((t) => { tono(784, t, 0.35, "sine", 0.3); tono(1175, t + 0.11, 0.55, "sine", 0.28); tono(2349, t + 0.11, 0.4, "sine", 0.06); });
  const fallo = () => seguro((t) => { tono(330, t, 0.22, "triangle", 0.25); tono(262, t + 0.16, 0.34, "triangle", 0.22); });
  function fanfarria() {
    seguro((t0) => {
      const g = ctx.createGain(); g.gain.value = 0.9; g.connect(ctx.destination);
      const trompeta = (f, t, d) => {
        const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(900, t); fl.frequency.linearRampToValueAtTime(3200, t + 0.08);
        const v = ctx.createGain(); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.3, t + 0.04); v.gain.setValueAtTime(0.3, t + d - 0.1); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
        fl.connect(v); v.connect(g);
        [0, 5].forEach((c) => { const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = c; o.connect(fl); o.start(t); o.stop(t + d + 0.05); });
      };
      [[523.25, 0, .16], [523.25, .18, .16], [659.25, .36, .16], [783.99, .54, .22], [659.25, .8, .14], [1046.5, .96, 1.1]].forEach(([f, dt, d]) => { trompeta(f, t0 + dt, d); if (dt >= .96) { trompeta(f / 2, t0 + dt, d); trompeta(f * 1.25 / 2, t0 + dt, d); } });
      const ru = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate), dat = ru.getChannelData(0);
      for (let i = 0; i < dat.length; i++) dat[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dat.length, 2);
      for (let k = 0; k < 6; k++) {
        const t = t0 + 0.4 + k * 0.6 + Math.random() * 0.2;
        tono(500, t, 0.3, "sine", 0.05, g);
        const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(); n.buffer = ru; f.type = "bandpass"; f.frequency.value = 600 + Math.random() * 1400;
        n.connect(f); f.connect(g); n.start(t + 0.3);
      }
    });
  }

  // ---- luces
  const EMO = ["✚", "✨", "⭐", "🩺", "💙", "✨"];
  function chispas(x, y, n = 14) {
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span"); p.className = "chispa"; p.textContent = EMO[i % EMO.length];
      const a = Math.random() * 6.283, d = 40 + Math.random() * 90;
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 30}px;--r:${(Math.random() * 360 - 180) | 0}deg;font-size:${13 + (Math.random() * 12 | 0)}px`;
      document.body.appendChild(p); setTimeout(() => p.remove(), 1500);
    }
  }
  const COL = ["#ff4d4d", "#ffd84d", "#5ec8ff", "#7dff9a", "#ff8ad8", "#ffffff", "#17a2a8"];
  function victoria(ms = 5500) {
    const cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:200;pointer-events:none";
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
    document.body.appendChild(cv);
    const g = cv.getContext("2d"), r = (a, b) => a + Math.random() * (b - a), confeti = [], ch = [];
    for (let i = 0; i < 140; i++) confeti.push({ x: r(0, W), y: r(-H, 0), vx: r(-1, 1) * dpr, vy: r(2, 5) * dpr, w: r(6, 12) * dpr, h: r(4, 8) * dpr, a: r(0, 6.3), va: r(-.2, .2), c: COL[i % COL.length] });
    const cohete = () => { const x = r(.15, .85) * W, y = r(.15, .5) * H, c = COL[(Math.random() * COL.length) | 0];
      for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, v = r(2, 6) * dpr; ch.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, c }); } };
    let cuadro = 0, ultimo = 0;
    const paso = () => {
      const t = cuadro++ * 17; g.clearRect(0, 0, W, H);
      if (t < ms - 1500 && t - ultimo > 650) { ultimo = t; cohete(); }
      ch.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .07 * dpr; p.vx *= .985; p.vida -= .012; if (p.vida > 0) { g.globalAlpha = p.vida; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.6 * dpr, 0, 6.3); g.fill(); } });
      for (let i = ch.length - 1; i >= 0; i--) if (ch[i].vida <= 0) ch.splice(i, 1);
      confeti.forEach((p) => { p.x += p.vx + Math.sin(p.a) * dpr; p.y += p.vy; p.a += p.va; if (p.y > H + 20 && t < ms - 2500) { p.y = -20; p.x = r(0, W); }
        g.globalAlpha = Math.max(0, Math.min(1, (ms - t) / 1200)); g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
      if (t < ms) setTimeout(paso, 16); else cv.remove();
    };
    cohete(); paso(); cv.addEventListener("click", () => cv.remove());
  }

  function tras(juego, ok) {
    const centro = () => { const e = document.querySelector(".resultado"); const b = e ? e.getBoundingClientRect() : null;
      return b ? [b.left + b.width / 2, b.top + Math.min(b.height / 2, 30)] : [innerWidth / 2, innerHeight / 3]; };
    setTimeout(() => {
      if (ok) {
        const racha = U.marcadorDe(juego).r;
        const [x, y] = centro(); chispas(x, y);
        if (racha > 0 && racha % 5 === 0) { victoria(); fanfarria(); toast(`🎉 ¡${racha} seguidos! · ${racha} in Folge!`); }
        else if (racha === 3) { victoria(2600); acierto(); toast("✨ ¡3 seguidos! · 3 in Folge!"); } else acierto();
      } else fallo();
    }, 30);
  }
  function toast(texto) {
    const d = document.createElement("div"); d.className = "toast-efecto"; d.textContent = texto; document.body.appendChild(d); setTimeout(() => d.remove(), 3500);
  }

  function iniciar() {
    // altavoz
    const b = document.createElement("button"); b.id = "btn-sonido"; b.type = "button";
    const ver = () => { b.textContent = activo() ? "🔊" : "🔇"; b.setAttribute("aria-pressed", activo()); b.title = activo() ? "Sonido activado" : "Sonido silenciado"; b.setAttribute("aria-label", b.title); };
    b.onclick = () => { try { localStorage.setItem(CLAVE, activo() ? "off" : "on"); } catch (e) { /* sin almacenamiento */ } ver(); if (activo()) clic(); };
    ver(); document.body.appendChild(b);
    // marcador: sonido y luces tras cada respuesta
    if (window.U && U.registrar) { const orig = U.registrar; U.registrar = (juego, ok) => { orig(juego, ok); tras(juego, ok); }; }
    // pulsar botones: onda de luz y "pop"
    document.addEventListener("pointerdown", (e) => {
      const el = e.target.closest(".btn,.chip,.seg,.ficha,.opcion,.juego"); if (!el || el.disabled) return;
      el.classList.remove("pulsa"); void el.offsetWidth; el.classList.add("pulsa"); clic();
    });
  }
  return { iniciar, activo, clic, acierto, fallo, victoria, fanfarria };
})();
Efectos.iniciar();
