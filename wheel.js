/*
  The wheel. On wide screens it's a full circle that opens up around the pointer.
  On narrow ones the same circle becomes a dial, seen from its right-hand edge, that you spin.

  It's a canvas because rescaling and turning 188 pieces of SVG text on every frame is slow, above
  all in Firefox. Each label is drawn once per size step into an off-screen sheet, and a frame only
  moves, turns and scales those images.
*/
(() => {
  const TAU = Math.PI * 2;
  const ABOVE = 56; // the canvas reaches this far up behind the page header
  const wrap = (a) => a - TAU * Math.round(a / TAU);
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  window.createWheel = (canvas, biases, { onFocus, onOpen }) => {
    const narrow = matchMedia("(max-width: 819px)");
    const ctx = canvas.getContext("2d");
    const leaves = biases.map((b) => ({ b, a: 0, ga: 0, len: 0, hit: false }));
    const byId = new Map(leaves.map((l) => [l.b.id, l]));

    let order = [], sections = [], groups = [];
    let longest = 0, W = 0, H = 0, dial = false, G = {};
    let focus = 0, focusTo = 0, power = 0, powerTo = 0, rot = 0, rotTo = null, speed = 0;
    let hover = null, selected = null, anim = 1, animStart = 0, raf = 0, drag = null;

    /* sectionsIn: [{ title, sec?, groups: [[bias id, …], …] }] */
    function arrange(sectionsIn, instant) {
      const gapG = 1.5, gapS = 3.2;
      const total = sectionsIn.reduce((n, x) => n + gapS + x.groups.reduce((m, g) => m + g.length + gapG, -gapG), 0);
      const step = TAU / total;
      let at = gapS / 2;
      order = []; sections = []; groups = [];
      sectionsIn.forEach((sec) => {
        const from = at;
        const mine = sec.groups.map((ids, gi) => {
          if (gi) at += gapG;
          const mid = (at + (ids.length - 1) / 2 + 0.5) * step;
          ids.forEach((id) => {
            const l = byId.get(id);
            l.a0 = l.a; l.ga0 = l.ga;
            l.to = (at + 0.5) * step; l.gto = mid; at += 1;
            order.push(l);
          });
          return { a: mid, sec: sec.sec, ids, from: (at - ids.length + 0.5) * step, till: (at - 0.5) * step };
        });
        const mid = ((from + at) / 2) * step;
        mine.forEach((g) => { g.root = mid; groups.push(g); });
        sections.push({ a: mid, sec: sec.sec, title: sec.title });
        at += gapS;
      });
      if (instant || still.matches) { leaves.forEach((l) => { l.a = l.to; l.ga = l.gto; }); anim = 1; }
      else { anim = 0; animStart = performance.now(); }
      if (dial) spinTo(selected || nearest(), true);
      kick();
    }

    let ink = {}, sheets = new Map(), dpr = 1, lit = false;
    const face = (px, bold) => `${bold ? 700 : 400} ${px}px "Archivo Narrow", "Helvetica Neue", Arial, sans-serif`;

    function readColours() {
      const css = getComputedStyle(document.documentElement);
      ink = Object.fromEntries(["ink", "bg", "info", "meaning", "fast", "memory"].map((k) => [k, css.getPropertyValue("--" + k).trim()]));
      sheets.clear();
    }

    /* All labels at one size. Sizes are made when first needed. */
    function sheet(level) {
      if (sheets.has(level)) return sheets.get(level);
      const k = level * dpr, columns = 4, rows = Math.ceil(leaves.length / columns);
      const cw = Math.ceil(longest * k) + 4, ch = Math.ceil(G.font * 1.6 * k);
      const el = document.createElement("canvas");
      el.width = cw * columns; el.height = ch * rows;
      const c = el.getContext("2d");
      c.font = face(G.font * k); c.textBaseline = "middle"; c.fillStyle = ink.ink;
      leaves.forEach((l, i) => c.fillText(l.b.name, (i % columns) * cw + 2, (Math.floor(i / columns) + 0.5) * ch));
      const out = { el, cw, ch, k, columns };
      sheets.set(level, out);
      return out;
    }

    function measure() {
      const r = canvas.getBoundingClientRect();
      if (!r.width) return;
      dial = narrow.matches;
      dpr = Math.min(3, window.devicePixelRatio || 1);
      const top = dial ? 0 : ABOVE;
      W = r.width; H = r.height - top;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(r.height * dpr);
      if (dial) {
        const R = 430;
        G = { cx: 118 - R, cy: H / 2, leaf: R, group: R - 62, hub: R - 200, title: 0, font: 11, mag: 1.7, k: 1.8, top };
      } else {
        const u = Math.min(W, H) / 1050;
        G = { cx: W / 2, cy: H / 2 + top, leaf: 352 * u, group: 252 * u, hub: 168 * u, title: 498 * u, font: Math.max(7, 9.8 * u), mag: Math.max(1.75, 15 / (9.8 * u)), k: 2.4, u, top };
      }
      sheets.clear();
      ctx.font = face(100);
      leaves.forEach((l, i) => { l.i = i; l.len = (ctx.measureText(l.b.name).width * G.font) / 100; });
      longest = Math.max(...leaves.map((l) => l.len));
      if (dial) { powerTo = power = 1; focus = focusTo = Math.PI / 2; spinTo(selected || hover || order[0], true); }
      else { rot = 0; rotTo = null; speed = 0; hover = null; refocus(); }
      api.onLayout?.({ dial, ...G, cy: G.cy - top });
      kick();
    }

    /* Opens the circle up around the focus and squeezes the far side. Returns [angle, magnification]. */
    function warp(a) {
      const d = wrap(a + rot - focus), k = G.k * power, x = Math.abs(d) / Math.PI;
      return [focus + Math.sign(d) * Math.PI * (((k + 1) * x) / (k * x + 1)), (k + 1) / (k * x + 1) ** 2];
    }
    const X = (a, r) => G.cx + r * Math.sin(a), Y = (a, r) => G.cy - r * Math.cos(a);
    const link = (a, ra, b, rb) => {
      const m = (ra + rb) / 2;
      ctx.moveTo(X(a, ra), Y(a, ra));
      ctx.bezierCurveTo(X(a, m), Y(a, m), X(b, m), Y(b, m), X(b, rb), Y(b, rb));
    };
    const strokes = (list, colour, alpha, width, path) => {
      if (!list.length) return;
      ctx.beginPath(); list.forEach(path);
      ctx.strokeStyle = colour; ctx.globalAlpha = alpha; ctx.lineWidth = width; ctx.stroke();
    };

    /* The largest scale at which labels still fit on the canvas. Mostly shared, so neighbours match in size. */
    function room(l, a) {
      if (dial) return Math.min(G.mag, (W - X(a, G.leaf) - 8) / (l.len * 1.06 + 9));
      const c = Math.cos(a), n = Math.abs(Math.sin(a));
      const up = c > 0 ? G.cy - 8 : H + G.top - G.cy - 2;
      const reach = Math.min(Math.abs(c) < 0.3 ? 1e9 : up / Math.abs(c), n < 0.3 ? 1e9 : (G.cx - 4) / n);
      return Math.max(0.5, Math.min(G.mag, (reach - G.leaf) / (Math.max(l.len, longest * 0.8) * 1.08 + 12)));
    }

    function drawLeaf(l, on) {
      const a = l.now, flip = Math.sin(a) < 0, scale = l.scale, colour = ink[l.b.sec];
      const t = a - Math.PI / 2 + (flip ? Math.PI : 0), q = scale * dpr, cos = Math.cos(t) * q, sin = Math.sin(t) * q;
      ctx.setTransform(cos, sin, -sin, cos, X(a, G.leaf) * dpr, Y(a, G.leaf) * dpr);
      ctx.globalAlpha = lit && !l.hit && !on ? 0.13 : 1;
      ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, TAU);
      ctx.fillStyle = l.b.demo ? ink.bg : colour; ctx.fill();
      ctx.strokeStyle = colour; ctx.lineWidth = 1.4; ctx.stroke();
      if (on) {
        ctx.font = face(G.font, true); ctx.textAlign = flip ? "right" : "left"; ctx.textBaseline = "middle"; ctx.fillStyle = colour;
        ctx.fillText(l.b.name, flip ? -9 : 9, 0);
      } else {
        const s = sheet([0.6, 0.8, 1, 1.35].find((x) => x >= scale - 0.01) || G.mag);
        const w = s.cw / s.k, h = s.ch / s.k, pad = 2 / s.k;
        ctx.drawImage(s.el, (l.i % s.columns) * s.cw, Math.floor(l.i / s.columns) * s.ch, s.cw, s.ch, flip ? -9 - l.len - pad : 9 - pad, -h / 2, w, h);
      }
    }

    function drawTitle(t) {
      const [a, m] = warp(t.a), alpha = Math.max(0, Math.min(1, 1 - (m - 1.1) * 1.6));
      if (!alpha) return;
      const low = Math.cos(a) < 0, r = G.title + (low ? 13 * G.u : 0), size = 18 * G.u, dir = low ? -1 : 1;
      ctx.font = `700 ${size}px Archivo, "Helvetica Neue", Arial, sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = alpha; ctx.fillStyle = ink[t.sec || "ink"];
      const total = ctx.measureText(t.title).width;
      for (let i = 0; i < t.title.length; i++) {
        const mid = (ctx.measureText(t.title.slice(0, i)).width + ctx.measureText(t.title.slice(0, i + 1)).width) / 2;
        const at = a + (dir * (mid - total / 2)) / r, turn = at + (low ? Math.PI : 0);
        ctx.setTransform(Math.cos(turn) * dpr, Math.sin(turn) * dpr, -Math.sin(turn) * dpr, Math.cos(turn) * dpr, X(at, r) * dpr, Y(at, r) * dpr);
        ctx.fillText(t.title[i], 0, 0);
      }
    }

    function draw() {
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H + G.top);
      const shown = [];
      for (const l of leaves) {
        const [a, m] = warp(l.a);
        l.now = a;
        if (dial && Math.abs(wrap(a - focus)) > 1.1) continue;
        l.scale = Math.min(room(l, a), Math.max(0.5, m));
        l.gnow = warp(l.ga)[0];
        shown.push(l);
      }
      const isOn = (l) => l === hover || l === selected;
      const twig = (l) => link(l.gnow, G.group, l.now, G.leaf - 4);
      for (const sec of ["info", "meaning", "fast", "memory"]) {
        const mine = shown.filter((l) => l.b.sec === sec);
        if (!dial) strokes(groups.filter((g) => g.sec === sec), ink[sec], lit ? 0.12 : 0.35, 1,
          (g) => link(g.root + rot + wrap(warp(g.root)[0] - g.root - rot), G.hub, warp(g.a)[0], G.group));
        strokes(mine.filter((l) => !isOn(l) && !(lit && l.hit)), ink[sec], lit ? 0.13 : 0.35, 1, twig);
        strokes(mine.filter((l) => !isOn(l) && lit && l.hit), ink[sec], 0.6, 1, twig);
        strokes(mine.filter(isOn), ink[sec], 1, 1.8, twig);
      }
      if (!dial) sections.forEach(drawTitle);
      shown.filter((l) => !isOn(l)).forEach((l) => drawLeaf(l, false));
      shown.filter(isOn).forEach((l) => drawLeaf(l, true));
      ctx.globalAlpha = 1;
      if (dial && mini?.isConnected) drawMini();
    }

    /* The whole wheel in small, turning along, with the current group in full colour. */
    let mini = null;
    function drawMini() {
      const S = mini.clientWidth, c = mini.getContext("2d"), px = Math.round(S * dpr), now = nearest();
      if (!S) return;
      if (mini.width !== px) mini.width = mini.height = px;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, S, S); c.lineCap = "round";
      const at = (a, r) => [S / 2 + r * Math.sin(a), S / 2 - r * Math.cos(a)];
      for (const g of groups) {
        const on = now && g.ids.includes(now.b.id), R = S / 2 - 3.5;
        c.strokeStyle = g.sec ? ink[g.sec] : ink.ink; c.globalAlpha = on ? 1 : 0.38;
        c.lineWidth = on ? 6 : 4; c.beginPath(); c.arc(S / 2, S / 2, R, g.from + rot - Math.PI / 2, g.till + rot - Math.PI / 2); c.stroke();
        c.lineWidth = on ? 2.4 : 1.3; c.beginPath();
        const h = S * 0.1, m = (h + R) / 2;
        c.moveTo(...at(g.root + rot, h)); c.bezierCurveTo(...at(g.root + rot, m), ...at(g.a + rot, m), ...at(g.a + rot, R)); c.stroke();
      }
    }

    /* How long each movement takes to cover most of its distance, in ms. Lower is snappier. */
    const GLIDE = 30, OPEN = 55, REARRANGE = 650;
    let before = 0;

    function frame(now) {
      raf = 0;
      const dt = before ? Math.min(50, Math.max(1, now - before)) : 16.7;
      const part = (ms) => (still.matches ? 1 : 1 - Math.exp(-dt / ms));
      let busy = false;
      if (anim < 1) {
        anim = Math.min(1, Math.max(0, now - animStart) / REARRANGE);
        const e = ease(anim);
        for (const l of leaves) { l.a = l.a0 + (l.to - l.a0) * e; l.ga = l.ga0 + (l.gto - l.ga0) * e; }
        busy = true;
      }
      const q = part(GLIDE);
      const df = wrap(focusTo - focus);
      if (Math.abs(df) > 0.0005) { focus += df * (power < 0.05 ? 1 : q); busy = true; } else focus = focusTo;
      if (Math.abs(powerTo - power) > 0.002) { power += (powerTo - power) * part(OPEN); busy = true; } else power = powerTo;
      if (dial && !drag) {
        if (Math.abs(speed) > 0.0006) { rot += (speed * dt) / 16.7; speed *= Math.pow(0.94, dt / 16.7); busy = true; if (Math.abs(speed) <= 0.0006) spinTo(nearest()); }
        else if (rotTo !== null) {
          const d = wrap(rotTo - rot);
          if (Math.abs(d) > 0.0002) { rot += d * q; busy = true; } else { rot = rotTo; rotTo = null; }
        }
      }
      draw();
      if (dial && order.length) setHover(nearest());
      before = busy ? now : 0;
      if (busy) kick();
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    function nearest(at = focusTo) {
      let best = null, bd = 9;
      for (const l of order) { const d = Math.abs(wrap(l.to + rot - at)); if (d < bd) { bd = d; best = l; } }
      return best;
    }
    function spinTo(l, now) {
      if (!l) return;
      speed = 0; rotTo = Math.PI / 2 - l.to;
      if (now) { rot = rotTo; rotTo = null; }
      kick();
    }
    function setHover(l) { if (l === hover) return; hover = l; kick(); onFocus((l || selected)?.b || null); }
    function refocus() {
      if (dial) return;
      if (selected) { focusTo = selected.to; powerTo = 1; } else powerTo = 0;
      kick();
    }

    const where = (e) => {
      const r = canvas.getBoundingClientRect(), x = e.clientX - r.left - G.cx, y = e.clientY - r.top - G.cy;
      return { a: Math.atan2(x, -y), d: Math.hypot(x, y), y: e.clientY - r.top };
    };
    const inRing = (d) => d > G.hub * 1.12 && d < G.title * 1.1;

    canvas.addEventListener("pointermove", (e) => {
      if (dial) {
        if (!drag) return;
        const dy = e.clientY - drag.y, dt = Math.max(1, e.timeStamp - drag.t);
        const turn = dy / (G.leaf * (G.k + 1));
        rot += turn; drag.y = e.clientY; drag.t = e.timeStamp; drag.moved += Math.abs(dy);
        drag.v = 0.6 * drag.v + 0.4 * (turn / dt) * 16;
        kick(); return;
      }
      if (e.pointerType === "touch") return;
      const p = where(e);
      if (!inRing(p.d)) { setHover(null); refocus(); return; }
      focusTo = p.a; powerTo = 1; setHover(nearest()); kick();
    });
    canvas.addEventListener("pointerleave", () => { if (!dial) { setHover(null); refocus(); } });
    canvas.addEventListener("pointerdown", (e) => {
      if (!dial) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { y: e.clientY, t: e.timeStamp, moved: 0, v: 0 }; speed = 0; rotTo = null;
    });
    const release = (e) => {
      if (!drag) return;
      const d = drag; drag = null;
      if (d.moved < 6 && e.type === "pointerup") {
        const y = where(e).y;
        let best = null, bd = 1e9;
        for (const l of order) if (Math.abs(wrap(l.now - focus)) < 1.1) { const q = Math.abs(G.cy - G.leaf * Math.cos(l.now) - y); if (q < bd) { bd = q; best = l; } }
        if (best && best === nearest()) onOpen(best.b); else spinTo(best);
      } else if (e.timeStamp - d.t < 80 && Math.abs(d.v) > 0.002 && !still.matches) { speed = Math.max(-0.12, Math.min(0.12, d.v)); kick(); }
      else spinTo(nearest());
    };
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("click", (e) => {
      if (dial) return;
      const p = where(e);
      if (!inRing(p.d)) return;
      focusTo = p.a; onOpen(nearest(p.a).b);
    });
    canvas.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const current = hover || selected;
      if (step) {
        e.preventDefault();
        const l = order[(order.indexOf(current) + step + order.length) % order.length] || order[0];
        if (dial) spinTo(l, true); else { focusTo = l.to; powerTo = 1; setHover(l); kick(); }
      } else if (e.key === "Enter" && current) onOpen(current.b);
    });

    const api = {
      arrange,
      select(id) { selected = byId.get(id) || null; if (!dial) hover = null; kick(); if (dial) spinTo(selected, true); else refocus(); onFocus((selected || (dial && hover))?.b || null); },
      light(ids) {
        lit = !!ids;
        leaves.forEach((l) => { l.hit = lit && ids.has(l.b.id); });
        kick();
      },
      order: () => order.map((l) => l.b),
      measure,
      mini(el) {
        mini = el;
        el.onclick = (e) => { const r = el.getBoundingClientRect(); spinTo(nearest(Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY))); };
        kick();
      },
    };
    new ResizeObserver(measure).observe(canvas);
    readColours();
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { readColours(); kick(); });
    Promise.all([400, 700].map((w) => document.fonts.load(`${w} 12px "Archivo Narrow"`))).then(measure, () => {});
    return api;
  };
})();
