/* Small experiments shown inside an entry. Each is a function that fills the given element. */
(() => {
  const h = (tag, props = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k in el && k !== "list") el[k] = v;
      else el.setAttribute(k, v);
    }
    el.append(...kids.flat().filter((x) => x != null));
    return el;
  };
  window.h = h;

  const rand = (n) => Math.floor(Math.random() * n);
  const p = (text) => h("p", {}, text);
  const btn = (label, onclick) => h("button", { type: "button", className: "btn", onclick }, label);
  const row = (...kids) => h("div", { className: "row" }, ...kids);
  const answer = (...parts) => h("div", { className: "answer" }, ...parts.map((x) => (typeof x === "string" ? p(x) : x)));
  const again = (root, demo) => btn("Try again", () => { root.replaceChildren(); demo(root); });

  /* A run of questions, then a comment on the answers. */
  const choices = (steps, reveal) => (root) => {
    const given = [];
    const ask = (i) => {
      const s = steps[i];
      const options = s.options.map((label, n) =>
        h("button", { type: "button", className: "option", onclick: (e) => {
          given.push(n);
          options.forEach((o) => { o.disabled = true; });
          e.currentTarget.classList.add("chosen");
          if (i + 1 < steps.length) ask(i + 1);
          else root.append(answer(...[reveal(given)].flat()));
        } }, label));
      root.append(p(s.q), h("div", { className: "options" }, ...options));
    };
    ask(0);
  };

  const dots = (points, label) => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "dots");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    for (const [x, y] of points) {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 1.5);
      svg.append(c);
    }
    return svg;
  };
  const cloud = (n) => {
    const pts = [];
    for (let tries = 0; pts.length < n && tries < 20000; tries++) {
      const q = [4 + Math.random() * 92, 4 + Math.random() * 92];
      if (pts.every((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) > 4.6)) pts.push(q);
    }
    return pts;
  };

  const anchoring = (root) => {
    const n = Math.random() < 0.5 ? 10 : 65;
    const slider = h("input", { type: "range", min: 0, max: 100, value: 50, "aria-label": "Your estimate in percent" });
    const out = h("output", {}, "50%");
    slider.oninput = () => { out.textContent = slider.value + "%"; };
    const second = () => root.append(
      p("And what's your best estimate?"), h("div", { className: "slider" }, slider, out),
      btn("That's my guess", (e) => {
        e.currentTarget.remove(); slider.disabled = true;
        root.append(answer(
          `You said ${slider.value}%. The answer is 28%: 54 of 193 members.`,
          `The ${n} was picked at random, and the page only ever picks 10 or 65. In the original experiment, the typical (median) guess was 25% after seeing 10, and 45% after seeing 65.`), again(root, anchoring));
      }));
    const o = ["Higher", "Lower"].map((l) => h("button", { type: "button", className: "option", onclick: (e) => {
      o.forEach((x) => { x.disabled = true; }); e.currentTarget.classList.add("chosen"); second();
    } }, l));
    root.append(p("A random number between 0 and 100:"), h("p", { className: "figure" }, String(n)),
      p("Is the share of African countries among the members of the United Nations higher or lower than that, in percent?"),
      h("div", { className: "options" }, ...o));
  };

  const baseRate = (root) => {
    const slider = h("input", { type: "range", min: 0, max: 100, value: 50, "aria-label": "Your estimate in percent" });
    const out = h("output", {}, "50%");
    slider.oninput = () => { out.textContent = slider.value + "%"; };
    root.append(
      p("One person in 100 has a certain disease. The test finds 90% of those who have it, and wrongly alarms 9% of those who don't. Your test is positive. How likely is it that you're ill?"),
      h("div", { className: "slider" }, slider, out),
      btn("Show me", (e) => {
        e.currentTarget.remove(); slider.disabled = true;
        const grid = h("div", { className: "people", role: "img", "aria-label": "1000 people: 9 ill with a positive test, 1 ill and missed, 89 healthy with a positive test" });
        for (let i = 0; i < 1000; i++) grid.append(h("i", { className: i < 9 ? "ill" : i < 98 ? "alarm" : "" }));
        root.append(answer(`About 9%. You said ${slider.value}%.`, grid,
          "Here are 1,000 people. 98 of them get a positive test, and only the 9 solid ones are ill. The other 89 are false alarms, because there are so many more healthy people to begin with."));
      }));
  };

  const coin = (root) => {
    const total = 12, seq = [];
    let hits = 0, runs = 0, switched = 0;
    const strip = h("p", { className: "coins", "aria-live": "polite" }, "\u00a0");
    const note = p("A fair coin, twelve throws. What comes next?");
    const guess = (g) => {
      const last = seq.length;
      if (last > 1 && seq[last - 1] === seq[last - 2]) { runs++; if (g !== seq[last - 1]) switched++; }
      const r = rand(2) ? "H" : "T";
      seq.push(r); if (g === r) hits++;
      strip.textContent = seq.join(" ");
      note.textContent = `${g === r ? "Right" : "Wrong"}. ${seq.length < total ? `${total - seq.length} to go.` : ""}`;
      if (seq.length === total) {
        buttons.remove();
        root.append(answer(
          `You got ${hits} of ${total}. Guessing gives you 6 on average, whatever your system.`,
          runs ? `${runs === 1 ? "Once" : runs + " times"} the last two throws had been the same, and you bet on a change in ${switched} of those. The coin never knew.` : "There were no runs this time. Try again for a more tempting one."), again(root, coin));
      }
    };
    const buttons = row(btn("Heads", () => guess("H")), btn("Tails", () => guess("T")));
    root.append(note, strip, buttons);
  };

  const clusters = (root) => {
    const random = Array.from({ length: 81 }, () => [3 + Math.random() * 94, 3 + Math.random() * 94]);
    const even = Array.from({ length: 81 }, (_, i) => [8 + (i % 9) * 10.5 + (Math.random() - 0.5) * 8, 8 + Math.floor(i / 9) * 10.5 + (Math.random() - 0.5) * 8]);
    const flip = rand(2);
    const sets = flip ? [even, random] : [random, even];
    const picks = sets.map((s, i) => h("button", { type: "button", className: "pick", "aria-label": i ? "Right" : "Left", onclick: () => {
      picks.forEach((x) => { x.disabled = true; });
      picks[flip].classList.add("chosen");
      root.append(answer(
        (i === flip ? "Yes, that one." : "It's the other one.") + " Its dots were placed completely at random.",
        "The tidy one was made by nudging a regular grid. Real chance leaves clumps and holes, and clumps look like they mean something."), again(root, clusters));
    } }, dots(s, "Square with scattered dots")));
    root.append(p("The dots in one of these squares are placed at random. Which one?"), h("div", { className: "pair" }, ...picks));
  };

  const weber = (root) => {
    const rounds = [[10, 15], [100, 105], [12, 17], [90, 95]];
    const right = [];
    const next = () => {
      root.replaceChildren();
      const i = right.length;
      if (i === rounds.length) {
        root.append(answer(
          `With about ten dots you got ${right[0] + right[2]} of 2, with about a hundred ${right[1] + right[3]} of 2.`,
          "The difference was five dots every time. Five more than ten is obvious. Five more than a hundred is close to guessing."), again(root, weber));
        return;
      }
      const flip = rand(2), [a, b] = rounds[i];
      const pair = h("div", { className: "pair" }, dots(cloud(flip ? b : a), "Dots"), dots(cloud(flip ? a : b), "Dots"));
      root.append(p("Which side has more dots?"), pair);
      setTimeout(() => {
        if (!pair.isConnected) return;
        pair.classList.add("hidden");
        root.append(row(...["Left", "Right"].map((l, n) => btn(l, () => { right.push(+((n === 0) === !!flip)); next(); }))));
      }, 1100);
    };
    root.append(p("Two squares of dots appear for a second. Say which has more. Four rounds."), btn("Start", next));
  };

  const contrast = (root) => {
    const box = h("div", { className: "greys" }, h("i"), h("i"), h("b"));
    root.append(p("Which of the two small squares is lighter?"), box,
      btn("Connect them", (e) => {
        const on = box.classList.toggle("joined");
        e.currentTarget.textContent = on ? "Take the bridge away" : "Connect them";
        if (!root.querySelector(".answer")) root.append(answer("Neither. They're exactly the same grey. Next to something dark it looks lighter, next to something light it looks darker, even now that you know."));
      }));
  };

  const triples = (root) => {
    let no = 0, count = 0;
    const inputs = [0, 1, 2].map((i) => h("input", { type: "number", inputMode: "numeric", required: true, step: "any", "aria-label": `Number ${i + 1}` }));
    const log = h("ul", { className: "log", "aria-live": "polite" }, h("li", {}, "2, 4, 6 fits"));
    const form = h("form", { className: "row", onsubmit: (e) => {
      e.preventDefault();
      const [a, b, c] = inputs.map((x) => +x.value);
      const ok = a < b && b < c;
      count++; if (!ok) no++;
      log.append(h("li", {}, `${a}, ${b}, ${c} ${ok ? "fits" : "doesn't fit"}`));
      inputs.forEach((x) => { x.value = ""; }); inputs[0].focus();
    } }, ...inputs, h("button", { className: "btn" }, "Test"));
    root.append(p("I have a rule for three numbers, and 2, 4, 6 fits it. Test as many triples as you like until you're sure what the rule is."), log, form,
      btn("I know the rule", (e) => {
        e.currentTarget.remove(); form.remove();
        root.append(answer("The rule: each number is larger than the one before. That's all.",
          count === 0 ? "You didn't test anything, which is one way of being sure."
            : no === 0 ? `You tested ${count === 1 ? "one triple" : count + " triples"}, and every one fitted. That's the trap: we try examples we expect to be right, and those can't show us that we're wrong.`
            : `You tested ${count}, and ${no === 1 ? "one of them" : no + " of them"} didn't fit. Those were the useful ones.`,
          "In the original study, 6 of 29 people got it right straight away. They had tested more, and tried more examples that could prove them wrong."), again(root, triples));
      }));
  };

  const hospital = (root) => choices([
    { q: "A small hospital has 15 births a day, a large one 45. Over a year, which of them has more days on which over 60% of the babies are boys?", options: ["The small one", "The large one", "About the same"] },
  ], ([a]) => {
    const year = (n) => { let d = 0; for (let i = 0; i < 365; i++) { let b = 0; for (let j = 0; j < n; j++) b += rand(2); if (b / n > 0.6) d++; } return d; };
    const res = p("");
    const run = () => { res.textContent = `One simulated year: ${year(15)} such days in the small hospital, ${year(45)} in the large one.`; };
    run();
    return [a === 0 ? "Right, the small one." : "The small one, by a wide margin.", res, "The fewer births, the more easily a day tips to one side. In the original study, more than half said it makes no difference.", btn("Simulate another year", run)];
  })(root);

  const plane = (root) => {
    const parts = { wings: "the wings", body: "the fuselage", tail: "the tail", engines: "the engines", cockpit: "the cockpit" };
    const wrap = h("div", { className: "plane" });
    const holes = [[60, 92], [78, 88], [98, 96], [46, 97], [240, 92], [222, 88], [203, 96], [256, 97], [84, 100], [217, 101], [146, 120], [153, 134], [148, 148], [155, 110], [144, 160], [132, 187], [168, 188], [150, 190], [120, 190], [178, 186]];
    wrap.innerHTML = `<svg viewBox="0 0 300 215" role="group" aria-label="Aeroplane seen from above, with bullet holes in the wings, fuselage and tail">
      <path data-part="wings" d="M136 72 L20 92 Q14 100 22 104 L136 106 Z M164 72 L280 92 Q286 100 278 104 L164 106 Z"/>
      <path data-part="tail" d="M140 176 L104 186 Q100 193 106 196 L194 196 Q200 193 196 186 L160 176 Z"/>
      <path data-part="body" d="M135 58 L165 58 L163 150 L156 204 L144 204 L137 150 Z"/>
      <path data-part="cockpit" d="M135 56 Q136 14 150 10 Q164 14 165 56 Z"/>
      <path data-part="engines" d="M100 66 h15 v34 h-15 Z M185 66 h15 v34 h-15 Z"/>
      ${holes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join("")}</svg>`;
    wrap.querySelectorAll("path").forEach((el) => {
      const part = el.dataset.part;
      el.setAttribute("tabindex", 0); el.setAttribute("role", "button"); el.setAttribute("aria-label", parts[part]);
      const choose = () => {
        wrap.querySelector(".chosen")?.classList.remove("chosen"); el.classList.add("chosen");
        root.querySelector(".answer")?.remove();
        const good = part === "engines" || part === "cockpit";
        root.append(answer(
          good ? `Yes, ${parts[part]}. There are no holes there because planes hit there didn't come back.` : `You chose ${parts[part]}. But these planes made it home, so holes there can be survived.`,
          "The statistician Abraham Wald worked on this problem in the Second World War. The story is usually told more neatly than the records support, but the reasoning holds: look at where the returning planes have no holes."));
      };
      el.addEventListener("click", choose);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
    });
    root.append(p("These are the hits found on bombers returning from their missions. You can armour one part. Tap it."), wrap);
  };

  const digits = (root) => {
    let n = 4;
    const round = () => {
      const s = Array.from({ length: n }, () => rand(10)).join("");
      const shown = h("p", { className: "figure" }, s);
      root.replaceChildren(p(`${n} digits.`), shown);
      setTimeout(() => {
        if (!shown.isConnected) return;
        const input = h("input", { type: "text", inputMode: "numeric", autocomplete: "off", "aria-label": "The digits you remember" });
        shown.replaceWith(h("form", { className: "row", onsubmit: (e) => {
          e.preventDefault();
          if (input.value.replace(/\D/g, "") === s) { n++; round(); return; }
          root.replaceChildren(answer(`It was ${s}. ` + (n > 4 ? `You managed ${n - 1}.` : "Four is where it starts."),
            "Most people manage between five and nine, and the better ones usually chunk: 1989 is one item, not four."), again(root, digits));
        } }, input, h("button", { className: "btn" }, "Check")));
        input.focus({ preventScroll: true });
      }, 700 + n * 450);
    };
    root.append(p("A number appears briefly. Type it from memory. It grows by one digit each time."), btn("Start", round));
  };

  const showWords = (root, words, odd, done) => {
    const slot = h("p", { className: "figure word" }, "\u00a0");
    root.replaceChildren(slot);
    let i = 0;
    const tick = () => {
      if (!slot.isConnected) return;
      if (i === words.length) return done();
      slot.textContent = words[i]; slot.classList.toggle("odd", i === odd); i++;
      setTimeout(tick, 1050);
    };
    tick();
  };
  const WORDS = ["lamp", "river", "ticket", "apple", "garden", "button", "letter", "window", "pepper", "bridge", "candle", "jacket", "pencil", "orange", "ladder", "market", "pillow", "guitar", "basket", "mirror"];
  const recall = (odd) => function demo(root) {
    const words = [...WORDS].sort(() => Math.random() - 0.5).slice(0, 12);
    const oddAt = odd ? 5 + rand(2) : -1;
    if (odd) words[oddAt] = "WALRUS";
    root.append(p("Twelve words, one per second. Afterwards, write down all you remember, in any order."), btn("Start", () =>
      showWords(root, words, oddAt, () => {
        const box = h("textarea", { rows: 3, "aria-label": "Words you remember" });
        root.replaceChildren(p("What do you remember?"), box, btn("Done", () => {
          const got = new Set(box.value.toLowerCase().split(/[^a-z]+/));
          const hit = words.map((w) => got.has(w.toLowerCase()));
          root.replaceChildren(
            h("ol", { className: "recall" }, ...words.map((w, i) => h("li", { className: hit[i] ? "hit" : "" }, w, h("span", { className: "sr" }, hit[i] ? " (remembered)" : " (forgotten)")))),
            answer(odd
              ? (hit[oddAt] ? `You kept the walrus, along with ${hit.filter(Boolean).length - 1} of the others. ` : "You lost the walrus, which is rare. ") + "An item that breaks the pattern usually survives, even in the middle of the list, where most words vanish."
              : `You remembered ${hit.filter(Boolean).length} of 12: ${hit.slice(0, 4).filter(Boolean).length} of the first four, ${hit.slice(4, 8).filter(Boolean).length} of the middle four, ${hit.slice(8).filter(Boolean).length} of the last four. Over many tries, the middle comes off worst.`),
            again(root, demo));
        }));
        box.focus({ preventScroll: true });
      })));
  };

  const falseMemory = (root) => {
    const words = ["bed", "rest", "awake", "tired", "dream", "wake", "snooze", "blanket", "doze", "slumber", "snore", "nap"];
    const test = ["dream", "chair", "sleep", "blanket", "river", "tired", "butter", "nap"];
    root.append(p("Read twelve words, one per second. Then say which ones you saw."), btn("Start", () =>
      showWords(root, words, -1, () => {
        const boxes = test.map((w) => h("button", { type: "button", className: "option", "aria-pressed": "false", onclick: (e) => {
          const b = e.currentTarget, on = b.classList.toggle("chosen"); b.setAttribute("aria-pressed", on);
        } }, w));
        root.replaceChildren(p("Which of these were in the list?"), h("div", { className: "options" }, ...boxes), btn("Done", (e) => {
          e.currentTarget.remove(); boxes.forEach((b) => { b.disabled = true; });
          root.append(answer(boxes[2].classList.contains("chosen")
            ? "“Sleep” was never there. You remember it because everything else was about it."
            : "Well done: “sleep” was never there. In the original experiments, 40 to 55% of people wrote it down.", "Memory stores the gist, then rebuilds the details to match."));
        }));
      })));
  };

  const loss = (root) => {
    const slider = h("input", { type: "range", min: 50, max: 500, step: 10, value: 100, "aria-label": "Amount you'd need to win" });
    const out = h("output", {}, "100");
    slider.oninput = () => { out.textContent = slider.value; };
    root.append(p("We toss a coin once. Tails, you pay 100. How much would you have to get for heads before you'd play?"),
      h("div", { className: "slider" }, slider, out), btn("I'd play for that", () => {
        root.querySelector(".answer")?.remove();
        const v = +slider.value;
        root.append(answer(v <= 100 ? "You'd play an even bet, or worse. That's unusual." : `From 101 on, the bet is in your favour. You asked for ${v}, so losing 100 weighs about ${(v / 100).toFixed(1)} times as much to you as winning 100.`,
          "Averaged over 150 studies, losses weigh about twice as much as gains."));
      }));
  };

  const ranges = (root) => {
    const qs = [["Year in which the Eiffel Tower was finished", 1889], ["Length of the Danube, in kilometres", 2850], ["Number of bones in an adult body", 206], ["Mozart's age when he died", 35], ["Average distance to the Moon, in kilometres", 384400]];
    const f = (n) => (n > 9999 ? n.toLocaleString("en") : String(n));
    const items = qs.map(([q]) => {
      const lo = h("input", { type: "number", required: true, "aria-label": q + ", at least" }), hi = h("input", { type: "number", required: true, "aria-label": q + ", at most" });
      return { lo, hi, el: h("div", { className: "range" }, p(q), row(lo, h("span", {}, "to"), hi)) };
    });
    const form = h("form", { onsubmit: (e) => {
      e.preventDefault();
      let ok = 0;
      items.forEach(({ lo, hi, el }, i) => {
        const v = qs[i][1], hit = Math.min(+lo.value, +hi.value) <= v && v <= Math.max(+lo.value, +hi.value);
        if (hit) ok++;
        lo.disabled = hi.disabled = true;
        el.append(h("p", { className: "result" }, `${hit ? "Inside" : "Outside"}. It's ${f(v)}.`));
      });
      form.querySelector(".btn").remove();
      root.append(answer(`${ok} of 5 were inside your range.`, "If you'd been as sure as you were asked to be, four or five would be. In studies, people catch far fewer, because their ranges are too narrow. You were free to make them as wide as you liked."));
    } }, ...items.map((x) => x.el), h("button", { className: "btn" }, "Check"));
    root.append(p("For each question, give a range that you're 90% sure contains the answer."), form);
  };

  const conf = triples;
  window.DEMOS = {
    "Anchoring": anchoring, "Base rate fallacy": baseRate, "Gambler's fallacy": coin, "Clustering illusion": clusters,
    "Weber-Fechner law": weber, "Contrast effect": contrast, "Confirmation bias": conf, "Congruence bias": conf,
    "Insensitivity to sample size": hospital, "Survivorship bias": plane, "Magic number 7±2": digits,
    "Serial-position effect": recall(), "Primacy effect": recall(), "Recency effect": recall(), "Von Restorff effect": recall(true),
    "False memory": falseMemory, "Loss aversion": loss, "Overconfidence effect": ranges,

    "Framing effect": choices([
      { q: "600 people are ill. Programme A saves 200 of them. With programme B, there's a one in three chance that all 600 are saved, and a two in three chance that nobody is.", options: ["Programme A", "Programme B"] },
      { q: "Another 600 people. With programme C, 400 of them die. With programme D, there's a one in three chance that nobody dies, and a two in three chance that all 600 do.", options: ["Programme C", "Programme D"] },
    ], ([a, b]) => [a === b ? "You were consistent. Most people aren't." : "You switched, and so do most people.", "A and C are the same programme, and so are B and D. When it's about saving, 72% took the safe option in the original study. When it's about dying, only 22% did."]),
    "Decoy effect": choices([
      { q: "A newspaper subscription for a year:", options: ["Online, 59", "Print, 125", "Print and online, 125"] },
    ], ([a]) => [["You took the cheap one.", "You found the one nobody takes.", "You took the big one, like most people."][a], "Print alone costs the same as both together, so why offer it? In Dan Ariely's experiment, 84% took the bundle while it was there. Without it, 68% took the cheap one."]),
    "Conjunction fallacy": choices([
      { q: "Linda is 31, outspoken and very bright. She studied philosophy and cared deeply about discrimination and social justice. Which is more likely?", options: ["She works in a bank", "She works in a bank and is active in the feminist movement"] },
    ], ([a]) => [a ? "It can't be. Every feminist bank clerk is also a bank clerk, so the second group can never be larger." : "Right. About 85% in the original study chose the other one.", "The added detail fits the description, so it makes the story better and the odds worse."]),
    "Sunk cost fallacy": choices([
      { q: "You've paid 100 for a weekend in the mountains and 50 for one by the sea. You'd enjoy the sea more. Now you notice that they're on the same weekend, and neither can be refunded.", options: ["Mountains", "Sea"] },
    ], ([a]) => [a ? "The better weekend. In the original study, more than half took the other one." : "Most people in the original study did the same.", "The 150 is gone either way. The only thing left to decide is which weekend you'd rather have."]),
    "Hyperbolic discounting": choices([
      { q: "What would you rather have?", options: ["100 today", "110 in a month"] },
      { q: "And now?", options: ["100 in twelve months", "110 in thirteen months"] },
    ], ([a, b]) => [a === 0 && b === 1 ? "You waited the second time, but not the first." : a === b ? "You were consistent. Many people take the money today, and are patient once it's a year away." : "That's the rarer way round.", "It's the same deal both times: ten more for one month of waiting. In a year, the second question becomes the first."]),
    "Money illusion": choices([
      { q: "Who's doing better after a year? Ann got a 2% raise while prices stayed the same. Ben got a 5% raise while prices went up by 4%.", options: ["Ann", "Ben"] },
    ], ([a]) => [a ? "Ann is. Her money buys 2% more, Ben's only about 1%." : "Right. Her money buys 2% more, Ben's only about 1%.", "Asked who's happier, though, 64% in the original study picked the one with the 5% raise."]),
    "Mental accounting": choices([
      { q: "You're at the theatre to buy a ticket for 20, and notice that you've lost a 20 note. Do you still buy the ticket?", options: ["Yes", "No"] },
      { q: "Another evening. You've bought the ticket for 20 already, and notice that you've lost it. Do you buy another one?", options: ["Yes", "No"] },
    ], ([a, b]) => [a === b ? "You treated both the same." : "You treated them differently, as many do.", "Either way, you're 20 poorer and standing outside a theatre. In the original study, 88% would buy a ticket after losing the note, but only 46% after losing the ticket. The second one felt like paying 40 for a play."]),
    "Omission bias": choices([
      { q: "A disease kills 10 in 10,000 children. A vaccine prevents it, but its side effects kill 5 in 10,000. Do you vaccinate your child? (The numbers are made up.)", options: ["Yes", "No"] },
    ], ([a]) => [a ? "Then the risk for your child is twice as high." : "That halves the risk for your child.", "Many people hesitate, because a death caused by something they did feels worse than one they let happen."]),
    "Zero-risk bias": choices([
      { q: "Two waste sites make people ill: 8 cases a year at the first, 4 at the second. You can pay for one clean-up.", options: ["First site: from 8 cases down to 3", "Second site: from 4 cases down to 0"] },
    ], ([a]) => [a ? "That prevents four cases. The other prevents five." : "That prevents five cases. The other only prevents four.", "Still, the second one sounds finished, and that's worth a lot to us."]),
    "Belief bias": choices([
      { q: "All flowers need water. Roses need water. Therefore, roses are flowers. Is that logical?", options: ["Yes", "No"] },
      { q: "All flowers need water. Dogs need water. Therefore, dogs are flowers. Is that logical?", options: ["Yes", "No"] },
    ], ([a, b]) => [a === 0 && b === 1 ? "It's the same argument twice." : a === 1 && b === 1 ? "Right, both times." : "Neither is, in fact.", "The first conclusion happens to be true, so the hole in the logic is easy to miss."]),
    "Forer effect": choices([
      { q: "About you: “You're critical of yourself. You have considerable abilities that you haven't put to use. You seem disciplined from outside, but can be worried and insecure inside. You pride yourself on thinking independently, and have found it unwise to be too frank with others.” How accurate is that?", options: ["Not at all", "Partly", "Quite", "Spot on"] },
    ], ([a]) => [a >= 2 ? "Everyone gets the same text." : "You're a tough audience. Everyone gets the same text.", "Bertram Forer gave his students one much like it in 1948, as a personal evaluation. They rated it 4.3 out of 5."]),
    "Time-saving bias": choices([
      { q: "Two road sections of ten kilometres each. Which change saves more time?", options: ["From 30 to 40 km/h", "From 100 to 130 km/h"] },
    ], ([a]) => [a ? "The other one, by far." : "Right, by far.", "From 30 to 40 saves five minutes, from 100 to 130 less than a minute and a half. The faster you already are, the less there is to gain."]),
    "Illusory superiority": choices([
      { q: "Compared with everybody else on the road, how well do you drive (or cycle)?", options: ["Worse than most", "About average", "Better than most"] },
    ], ([a]) => [a === 2 ? "So does almost everyone." : "A rare answer.", "In a study from 1981, 93% of the American students asked put themselves in the better half. Of the Swedish ones, 69% did."]),
  };
})();
