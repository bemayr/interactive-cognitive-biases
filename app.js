(() => {
  /* ---------- data ---------- */
  const { PLACES, sections, biases, byId, byName, related, signs, sources, TITLES } = window.CATALOG;
  for (const b of biases) b.demo = window.DEMOS[b.name];

  /* Every bias has its own address and its own page (see build.js). Opened as a local file, it's all one page. */
  const ROOT = new URL(".", document.currentScript.src).href;
  const local = location.protocol === "file:";
  const to = (id) => (local ? location.href.split("#")[0] + "#/" + id : ROOT + (byId.has(id) ? `bias/${id}/` : id ? id + "/" : ""));
  const here = () => {
    const hash = location.hash.match(/^#\/(.*)$/);
    if (hash) return decodeURIComponent(hash[1]);
    return local ? "" : location.href.split(/[?#]/)[0].slice(ROOT.length).replace(/^bias\//, "").replace(/(index\.html|\/)+$/, "");
  };
  const go = (id) => { if (local) location.hash = "#/" + id; else { history.pushState(null, "", to(id)); route(); } };

  const ARRANGE = {
    why: ["Why it happens", () => sections.map((s) => ({ title: s.title, sec: s.id, groups: s.groups.map((g) => g.items.map((b) => b.id)) }))],
    where: ["Where you meet it", () => Object.entries(PLACES).map(([k, title]) => ({ title, groups: [biases.filter((b) => b.place === k).map((b) => b.id)] }))],
    az: ["A to Z", () => {
      const letters = new Map();
      [...biases].sort((a, b) => a.name.localeCompare(b.name)).forEach((b) => { const l = b.name[0]; letters.set(l, [...(letters.get(l) || []), b.id]); });
      return [...letters].map(([title, ids]) => ({ title, groups: [ids] }));
    }],
  };

  /* ---------- wheel ---------- */
  const $ = (q) => document.querySelector(q);
  const hub = $("#hub"), panel = $("#panel");
  let arrangement = "why", view = "home", hubRest = null, query = "";
  const narrow = matchMedia("(max-width: 819px)");
  const open = (b) => { if (live) live.el.scrollIntoView({ behavior: "smooth" }); else go(b.id); };
  /* On a phone, the entry under the dial follows the dial. The rest of it waits until the dial has settled. */
  let live = null, settle = 0;
  /* Above the dial: the whole wheel in small, and which part of it you're in. */
  const mini = h("canvas", { width: 1, height: 1, "aria-hidden": "true" });
  const where = h("div", { className: "where" }, mini, h("p", {}, h("strong", {}), h("span", {})));
  const place = (b) => {
    const [title, text] = { why: [b.section.title, b.group.text], where: [PLACES[b.place], "Where you meet it"], az: [b.name[0], "A to Z"] }[arrangement];
    where.dataset.sec = arrangement === "why" ? b.sec : "";
    where.querySelector("strong").textContent = title;
    where.querySelector("span").textContent = text;
  };
  const follow = (b) => {
    if (!b || live.b === b) return;
    live.b = b;
    place(b);
    live.el.dataset.sec = b.sec;
    live.head.replaceChildren(...entryHead(b));
    live.rest.style.visibility = "hidden";
    clearTimeout(settle);
    const mine = live;
    settle = setTimeout(() => {
      if (live !== mine) return;
      live.rest.replaceChildren(...entryRest(b));
      live.rest.style.visibility = "";
      if (view === "bias" && here() !== b.id) { history.replaceState(null, "", to(b.id)); document.title = b.title; wheel.select(b.id); }
    }, 140);
  };
  const showHub = (b) => {
    if (live) return follow(b);
    if (b) {
      hub.dataset.sec = b.sec;
      hub.replaceChildren(h("strong", {}, b.name), h("span", {}, b.what));
    } else {
      delete hub.dataset.sec;
      hub.replaceChildren(...(hubRest || [h("strong", {}, "188 shortcuts your mind takes"), h("span", {}, "Move around the wheel to see them.")]));
    }
  };
  const wheel = window.createWheel($("#wheel"), biases, { onFocus: showHub, onOpen: open });
  wheel.onLayout = ({ dial, cx, cy, hub: r, u }) => {
    if (dial) return;
    Object.assign(hub.style, { left: cx + "px", top: cy + "px", width: r * 1.66 + "px", height: r * 1.5 + "px", fontSize: Math.max(11.5, 17 * u) + "px" });
  };
  const arrange = (key, instant) => { arrangement = key; wheel.arrange(ARRANGE[key][1](), instant); if (live?.b) place(live.b); };
  const rest = (...nodes) => { hubRest = nodes.length ? nodes : null; showHub(null); };

  const biasLink = (b, extra) => h("li", { "data-sec": b.sec }, h("a", { href: to(b.id) }, b.name), extra ? h("div", {}, extra) : null);
  const names = (list) => h("p", { className: "names" }, ...list.map((b) => h("a", { href: to(b.id) }, b.name)));

  /* ---------- home ---------- */
  function home() {
    const search = h("input", { type: "search", placeholder: "Search", value: query, "aria-label": "Search the biases", autocomplete: "off" });
    const results = h("div", { className: "results" });
    const more = h("div", { className: "stack more" },
      h("p", {}, "Every bias here solves a problem. There's too much to take in, too little of it makes sense, we have to act anyway, and we can't remember it all. So the mind takes shortcuts, and sometimes they lead somewhere silly."),
      h("h2", { className: "gap" }, "Arrange the wheel by"),
      h("div", { className: "tabs" }, ...Object.entries(ARRANGE).map(([k, [label]]) =>
        h("button", { type: "button", className: "link", "aria-pressed": String(k === arrangement), onclick: (e) => {
          e.currentTarget.parentNode.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
          arrange(k);
          if (narrow.matches) scrollTo({ top: 0, behavior: "smooth" });
        } }, label))),
      h("h2", { className: "gap" }, "Catch yourself"),
      h("p", {}, "The hollow dots have a small experiment to go with them. A few to start with:"),
      names(["Anchoring", "Confirmation bias", "Survivorship bias", "False memory", "Overconfidence effect", "Clustering illusion", "Framing effect"].map((n) => byName.get(n))),
      h("details", { className: "gap all" }, h("summary", {}, "All 188 as a list"),
        ...sections.flatMap((x) => [h("h2", {}, x.title), ...x.groups.flatMap((g) => [h("h3", {}, g.text), names(g.items)])])),
      h("p", { className: "soft small gap" }, "After the ", h("a", { href: "https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg" }, "Cognitive Bias Codex"), " by John Manoogian III, with categories by Buster Benson, based on Wikipedia's list. Shared under ", h("a", { href: "https://creativecommons.org/licenses/by-sa/4.0/" }, "CC BY-SA 4.0"), "."));
    const update = () => {
      query = search.value;
      const q = query.trim().toLowerCase();
      more.hidden = !!q;
      document.body.classList.toggle("searching", !!q);
      if (!q) { results.replaceChildren(); wheel.light(null); return; }
      const inName = biases.filter((b) => b.name.toLowerCase().includes(q));
      const found = [...inName, ...biases.filter((b) => !inName.includes(b) && (b.what + " " + b.example).toLowerCase().includes(q))];
      wheel.light(new Set(found.map((b) => b.id)));
      results.replaceChildren(found.length ? h("ul", { className: "list" }, ...found.map((b) => biasLink(b, b.what))) : h("p", {}, "Nothing with that word. Try a simpler one, or ", h("a", { href: to("situation") }, "describe the situation"), " instead."));
    };
    search.oninput = update;
    live = null;
    if (narrow.matches) {
      const head = h("div", { className: "stack", "aria-live": "polite" }), tail = h("div", { className: "stack" });
      live = { b: null, head, rest: tail, el: h("article", { className: "stack entry" }, head, tail) };
    }
    panel.replaceChildren(h("div", { className: "stack" }, h("div", { className: "find" }, search), live && where, results, live?.el, more));
    if (live) wheel.mini(mini); else rest();
    const finding = (on) => { document.body.classList.toggle("finding", on); $("#find").setAttribute("aria-expanded", String(on)); };
    finding(!!query);
    $("#find").onclick = () => {
      const on = !document.body.classList.contains("finding");
      finding(on);
      if (on) search.focus(); else { search.value = ""; update(); }
    };
    update();
  }

  /* ---------- one bias ---------- */
  const entryHead = (b) => [h(live ? "h2" : "h1", { className: "c" }, b.name), h("p", { className: "lead" }, b.what), h("p", {}, b.example)];
  function entryRest(b) {
    const suspect = signs(b), demo = b.demo && h("div", { className: "demo" });
    if (demo) b.demo(demo);
    return [
      demo,
      suspect.length && h("h2", { className: "gap" }, "When to suspect it"),
      suspect.length && h("ul", { className: "list tight" }, ...suspect.map((x) => h("li", {}, h("strong", {}, x.text + "."), " ", x.reason))),
      h("h2", { className: "gap" }, "Why we do it"),
      h("p", {}, b.group.text + "."),
      h("h2", { className: "gap" }, "Close relatives"),
      names(related(b)),
      h("h2", { className: "gap" }, "Sources"),
      h("ul", { className: "list tight sources" },
        ...sources(b).map((x) => h("li", {}, x.who + ". ", x.url ? h("a", { href: x.url }, x.title) : x.title, ". " + x.where + ".")),
        h("li", {}, h("a", { href: b.wiki }, "Wikipedia"))),
    ].filter(Boolean);
  }
  function detail(b, from) {
    const order = wheel.order(), i = order.indexOf(b);
    const step = (d, label) => h("a", { href: to(order[(i + d + order.length) % order.length].id) }, label);
    panel.replaceChildren(h("article", { className: "stack", "data-sec": b.sec },
      from === "situation" ? h("a", { href: to("situation") }, "Back to your situation") : null,
      ...entryHead(b), ...entryRest(b),
      h("p", { className: "names" }, step(-1, "Previous"), step(1, "Next"))));
  }

  /* ---------- a situation ---------- */
  const story = { text: "", on: new Map(), touched: new Map() };
  const read = () => {
    story.on = new Map();
    window.OBSERVATIONS.forEach((o, i) => {
      const m = story.text.match(o.match);
      if (story.touched.has(i) ? story.touched.get(i) : m) story.on.set(i, m ? m[0].trim() : "");
    });
  };
  const suspects = () => {
    const score = new Map();
    for (const i of story.on.keys()) Object.entries(window.OBSERVATIONS[i].why).forEach(([name, reason], n) => {
      const e = score.get(name) || { b: byName.get(name), points: 0, reasons: [] };
      e.points += 1 - n * 0.15; e.reasons.push([n, reason]);
      score.set(name, e);
    });
    for (const e of score.values()) e.reasons = e.reasons.sort((a, b) => a[0] - b[0]).map((r) => r[1]);
    return [...score.values()].sort((a, b) => b.points - a.points);
  };
  function situation() {
    const box = h("textarea", { rows: 6, id: "story", value: story.text, placeholder: "We hired him after ten minutes, because…" });
    const seen = h("div", { className: "stack" }), out = h("div", { className: "stack" });
    let all = false, expanded = false;

    const check = (i) => {
      const o = window.OBSERVATIONS[i], quote = story.on.get(i);
      return h("label", {}, h("input", { type: "checkbox", checked: story.on.has(i), onchange: (e) => {
        story.touched.set(i, e.currentTarget.checked); read(); draw();
        (panel.querySelector(`[data-i="${i}"] input`) || box).focus({ preventScroll: true });
      } }), h("span", { }, o.text, quote ? h("q", { style: "margin-left:.4em" }, quote) : null));
    };
    const item = (i) => { const el = check(i); el.dataset.i = i; return el; };
    const draw = () => {
      const top = suspects(), idx = window.OBSERVATIONS.map((_, i) => i);
      const on = idx.filter((i) => story.on.has(i)), off = idx.filter((i) => !story.on.has(i));
      const wrote = story.text.trim().length > 0;
      const others = h("details", { className: "checks", open: expanded || (wrote && !on.length) },
        h("summary", { onclick: (e) => { expanded = !e.currentTarget.parentNode.open; } }, on.length ? "Did anything else happen?" : wrote ? "Nothing recognised yet. Tick what fits:" : "Or tick what happened"), ...off.map(item));
      seen.replaceChildren(...(on.length ? [h("h2", { className: "gap" }, "What seems to have happened"), h("div", { className: "checks" }, ...on.map(item))] : []), others);
      const shown = all ? top : top.slice(0, 6);
      out.replaceChildren(...(top.length ? [
        h("h2", { className: "gap" }, "Biases that may have been at work"),
        h("ul", { className: "list" }, ...shown.map((x) => biasLink(x.b, x.reasons.slice(0, 2).join(" ")))),
        top.length > shown.length ? h("button", { type: "button", className: "link", onclick: () => { all = true; draw(); } }, `Show ${top.length - shown.length} more`) : null,
        h("p", { className: "soft small gap" }, "These are suggestions from the words you used and the boxes you ticked. Your text stays in this tab."),
      ].filter(Boolean) : []));
      wheel.light(top.length ? new Set(top.map((x) => x.b.id)) : null);
      rest(...(top.length ? [h("strong", {}, top.length === 1 ? "1 suspect" : `${top.length} suspects`), h("span", {}, "They're lit on the wheel.")] : [h("strong", {}, "What happened?"), h("span", {}, "Tell it in your own words.")]));
    };
    const set = (text) => { story.text = box.value = text; story.touched.clear(); all = false; read(); draw(); };
    let timer;
    box.oninput = () => { clearTimeout(timer); timer = setTimeout(() => { story.text = box.value; read(); draw(); }, 250); };
    panel.replaceChildren(h("div", { className: "stack" },
      h("h1", {}, h("label", { htmlFor: "story" }, "What happened?")),
      h("p", {}, "Describe a decision, an argument or a mistake in a few sentences."),
      box,
      h("p", { className: "names" }, "Or take one of these: ", h("br"), ...window.EXAMPLES.map((x) => h("button", { type: "button", className: "link", style: "margin-right:18px", onclick: () => set(x.text) }, x.name))),
      out, seen));
    read(); draw();
  }

  /* ---------- routes ---------- */
  let last = null;
  function route() {
    const id = here();
    if (!local && location.hash.startsWith("#/")) history.replaceState(null, "", to(id));
    const b = byId.get(id);
    const from = view === "situation" || (view === "bias" && last === "situation") ? "situation" : "home";
    view = b ? "bias" : id === "situation" ? "situation" : "home";
    last = view === "bias" ? from : null;
    const dial = narrow.matches && view !== "situation" && from !== "situation" || narrow.matches && view === "home";
    document.body.dataset.view = view;
    document.body.classList.toggle("dial", dial);
    document.body.classList.remove("searching");
    live = null;
    document.title = b ? b.title : TITLES[view];
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === (b ? from : view)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (b && dial) { query = ""; home(); wheel.select(id); follow(b); }
    else if (b) {
      if (from !== "situation") wheel.light(null);
      wheel.select(id); detail(b, from);
    } else if (view === "situation") { wheel.select(null); situation(); }
    else { home(); wheel.select(null); }
    panel.scrollTop = 0;
    if (narrow.matches) scrollTo(0, 0);
  }
  arrange("why", true);
  wheel.measure();
  document.querySelectorAll("header a").forEach((a) => { a.href = to(a.dataset.nav === "situation" ? "situation" : ""); });
  history.scrollRestoration = "manual"; // the page is rebuilt on every step, so old positions mean nothing
  addEventListener("hashchange", route);
  narrow.addEventListener("change", route);
  if (!local) {
    addEventListener("popstate", route);
    document.addEventListener("click", (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || !a.href.startsWith(ROOT) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (a.href !== location.href) history.pushState(null, "", a.href);
      route();
    });
  }
  route();
})();
