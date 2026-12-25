/*
  The wheel. On wide screens it's a full circle that opens up around the pointer.
  On narrow ones the same circle becomes a dial, seen from its right-hand edge, that you spin.
*/
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const TAU = Math.PI * 2;
  const s = (tag, attrs = {}, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.append(el);
    return el;
  };
  const wrap = (a) => a - TAU * Math.round(a / TAU);
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  window.createWheel = (svg, biases, { onFocus, onOpen }) => {
    const narrow = matchMedia("(max-width: 819px)");
    const branches = s("g", {}, svg), twigs = s("g", {}, svg), titles = s("g", {}, svg), leavesEl = s("g", {}, svg);
    const leaves = biases.map((b) => {
      const g = s("g", { class: "leaf" + (b.demo ? " try" : ""), "data-sec": b.sec }, leavesEl);
      s("circle", { r: 2.6 }, g);
      const text = s("text", { x: 9 }, g);
      text.textContent = b.name;
      return { b, g, text, twig: s("path", { class: "twig", "data-sec": b.sec }, twigs), a: 0, ga: 0, flip: null };
    });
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
      branches.replaceChildren(); titles.replaceChildren();
      sectionsIn.forEach((sec, si) => {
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
          return { a: mid, el: s("path", { class: "branch", ...(sec.sec && { "data-sec": sec.sec }) }, branches) };
        });
        const mid = ((from + at) / 2) * step;
        mine.forEach((g) => { g.root = mid; groups.push(g); });
        const id = "arc" + si;
        const path = s("path", { id, fill: "none" }, titles);
        const text = s("text", { class: "title", "text-anchor": "middle", ...(sec.sec && { "data-sec": sec.sec }) }, titles);
        const tp = s("textPath", { href: "#" + id, startOffset: "50%" }, text);
        tp.textContent = sec.title;
        sections.push({ a: mid, path, text });
        at += gapS;
      });
      if (instant || still.matches) { leaves.forEach((l) => { l.a = l.to; l.ga = l.gto; }); anim = 1; }
      else { anim = 0; animStart = performance.now(); }
      if (dial) spinTo(selected || nearest(), true);
      kick();
    }

    function measure() {
      const r = svg.getBoundingClientRect();
      if (!r.width) return;
      W = r.width; H = r.height; dial = narrow.matches;
      if (dial) {
        const R = 430;
        G = { cx: 118 - R, cy: H / 2, leaf: R, group: R - 62, hub: R - 200, title: 0, font: 11, mag: 1.7, k: 1.8 };
      } else {
        const u = Math.min(W, H) / 1050;
        G = { cx: W / 2, cy: H / 2, leaf: 352 * u, group: 252 * u, hub: 168 * u, title: 498 * u, font: Math.max(7, 9.8 * u), mag: Math.max(1.75, 15 / (9.8 * u)), k: 2.4, u };
        titles.setAttribute("font-size", 18 * u);
      }
      leavesEl.setAttribute("font-size", G.font);
      leaves.forEach((l) => { l.len = l.text.getComputedTextLength(); });
      longest = Math.max(...leaves.map((l) => l.len));
      titles.style.display = dial ? "none" : "";
      if (dial) { powerTo = power = 1; focus = focusTo = Math.PI / 2; spinTo(selected || hover || order[0], true); }
      else { rot = 0; rotTo = null; speed = 0; hover = null; refocus(); }
      api.onLayout?.({ dial, ...G });
      kick();
    }

    /* Opens the circle up around the focus and squeezes the far side. Returns [angle, magnification]. */
    function warp(a) {
      const d = wrap(a + rot - focus), k = G.k * power, x = Math.abs(d) / Math.PI;
      return [focus + Math.sign(d) * Math.PI * (((k + 1) * x) / (k * x + 1)), (k + 1) / (k * x + 1) ** 2];
    }
    const px = (a, r) => (G.cx + r * Math.sin(a)).toFixed(1) + " " + (G.cy - r * Math.cos(a)).toFixed(1);
    const link = (a, ra, b, rb) => { const m = (ra + rb) / 2; return `M${px(a, ra)}C${px(a, m)} ${px(b, m)} ${px(b, rb)}`; };

    /* The largest scale at which labels still fit above and below. Mostly shared, so neighbours match in size. */
    function room(l, a) {
      if (dial) return G.mag;
      const c = Math.abs(Math.cos(a));
      return c < 0.3 ? G.mag : Math.max(0.5, Math.min(G.mag, ((G.cy + (Math.cos(a) > 0 ? 48 : 6)) / c - G.leaf) / (Math.max(l.len, longest * 0.8) * 1.08 + 12)));
    }

    function draw() {
      for (const l of leaves) {
        const [a, m] = warp(l.a);
        l.now = a;
        const visible = !dial || Math.abs(wrap(a - focus)) < 1.1;
        l.g.style.display = l.twig.style.display = visible ? "" : "none";
        if (!visible) continue;
        const flip = Math.sin(a) < 0;
        if (flip !== l.flip) {
          l.flip = flip;
          l.text.setAttribute("text-anchor", flip ? "end" : "start");
          l.text.setAttribute("x", flip ? -9 : 9);
        }
        const deg = (a * 180) / Math.PI - 90 + (flip ? 180 : 0);
        l.g.setAttribute("transform", `translate(${px(a, G.leaf)})rotate(${deg.toFixed(2)})scale(${Math.min(room(l, a), Math.max(0.5, m)).toFixed(3)})`);
        l.twig.setAttribute("d", link(warp(l.ga)[0], G.group, a, G.leaf - 4));
      }
      for (const g of groups) {
        g.el.setAttribute("d", link(g.root + rot + wrap(warp(g.root)[0] - g.root - rot), G.hub, warp(g.a)[0], G.group));
        g.el.style.display = dial ? "none" : "";
      }
      if (!dial) for (const t of sections) {
        const [a, m] = warp(t.a);
        const low = Math.cos(a) < 0, r = G.title + (low ? 13 * G.u : 0), w = 1.5;
        t.path.setAttribute("d", low ? `M${px(a + w, r)}A${r} ${r} 0 0 0 ${px(a - w, r)}` : `M${px(a - w, r)}A${r} ${r} 0 0 1 ${px(a + w, r)}`);
        t.text.style.opacity = Math.max(0, Math.min(1, 1 - (m - 1.1) * 1.6));
      }
    }

    function frame(now) {
      raf = 0;
      let busy = false;
      if (anim < 1) {
        anim = Math.min(1, (now - animStart) / 1100);
        const e = ease(anim);
        for (const l of leaves) { l.a = l.a0 + (l.to - l.a0) * e; l.ga = l.ga0 + (l.gto - l.ga0) * e; }
        busy = true;
      }
      const q = still.matches ? 1 : 0.22;
      const df = wrap(focusTo - focus);
      if (Math.abs(df) > 0.0005) { focus += df * (power < 0.05 ? 1 : q); busy = true; } else focus = focusTo;
      if (Math.abs(powerTo - power) > 0.002) { power += (powerTo - power) * (still.matches ? 1 : 0.13); busy = true; } else power = powerTo;
      if (dial && !drag) {
        if (Math.abs(speed) > 0.0006) { rot += speed; speed *= 0.94; busy = true; if (Math.abs(speed) <= 0.0006) spinTo(nearest()); }
        else if (rotTo !== null) {
          const d = wrap(rotTo - rot);
          if (Math.abs(d) > 0.0002) { rot += d * q; busy = true; } else { rot = rotTo; rotTo = null; }
        }
      }
      draw();
      if (dial && order.length) setHover(nearest());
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
    function mark() { for (const l of leaves) { const on = l === hover || l === selected; l.g.classList.toggle("on", on); l.twig.classList.toggle("on", on); if (on && l.g.nextSibling) leavesEl.append(l.g); } }
    function setHover(l) { if (l === hover) return; hover = l; mark(); onFocus((l || selected)?.b || null); }
    function refocus() {
      if (dial) return;
      if (selected) { focusTo = selected.to; powerTo = 1; } else powerTo = 0;
      kick();
    }

    const where = (e) => {
      const r = svg.getBoundingClientRect(), x = e.clientX - r.left - G.cx, y = e.clientY - r.top - G.cy;
      return { a: Math.atan2(x, -y), d: Math.hypot(x, y), y: e.clientY - r.top };
    };
    const inRing = (d) => d > G.hub * 1.12 && d < G.title * 1.1;

    svg.addEventListener("pointermove", (e) => {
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
    svg.addEventListener("pointerleave", () => { if (!dial) { setHover(null); refocus(); } });
    svg.addEventListener("pointerdown", (e) => {
      if (!dial) return;
      svg.setPointerCapture(e.pointerId);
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
    svg.addEventListener("pointerup", release);
    svg.addEventListener("pointercancel", release);
    svg.addEventListener("click", (e) => {
      if (dial) return;
      const p = where(e);
      if (!inRing(p.d)) return;
      focusTo = p.a; onOpen(nearest(p.a).b);
    });
    svg.addEventListener("keydown", (e) => {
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
      select(id) { selected = byId.get(id) || null; hover = null; mark(); if (dial) spinTo(selected, true); else refocus(); onFocus(selected?.b || null); },
      light(ids) {
        svg.classList.toggle("lit", !!ids);
        leaves.forEach((l) => { const hit = !!ids && ids.has(l.b.id); l.g.classList.toggle("hit", hit); l.twig.classList.toggle("hit", hit); });
      },
      order: () => order.map((l) => l.b),
      measure,
    };
    new ResizeObserver(measure).observe(svg);
    document.fonts?.ready.then(measure);
    return api;
  };
})();
