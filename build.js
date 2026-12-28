/*
  Writes one real page per bias, so that each has an address, a title and text that search engines
  and assistants can read without running JavaScript. Run it after changing anything in data/:

      node build.js
*/
const SITE = "https://biaswheel.com/"; // change this when the domain changes

const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = vm.createContext({ window: {} });
for (const f of ["data/biases.js", "data/situations.js", "data/sources.js", "catalog.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, f), "utf8"), ctx);
const { sections, biases, related, signs, sources, TITLES } = ctx.window.CATALOG;

const e = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (b) => `bias/${b.id}/`;
const links = (list) => `<p class="names">${list.map((b) => `<a href="${url(b)}">${e(b.name)}</a>`).join(" ")}</p>`;
const CODEX = "https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg";
const LICENSE = "https://creativecommons.org/licenses/by-sa/4.0/";
const setId = SITE + "#biases";

function page({ at, view, title, description, social, teaser = description, body, data }) {
  const base = "../".repeat(at.split("/").length - 1) || "./";
  const nav = (name) => (view === name ? ' aria-current="page"' : "");
  const brand = `<a href="./"><img src="favicon.svg" alt="" width="30" height="30"><span>Cognitive biases</span></a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<base href="${base}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
<link rel="canonical" href="${SITE}${at}">
<meta property="og:type" content="${view === "bias" ? "article" : "website"}">
<meta property="og:site_name" content="Cognitive biases">
<meta property="og:title" content="${e(social)}">
<meta property="og:description" content="${e(teaser)}">
<meta property="og:url" content="${SITE}${at}">
<meta property="og:image" content="${SITE}og.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="A wheel of 188 dots in four colours, joined by branches to the centre, next to the title Cognitive biases">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#14171c" media="(prefers-color-scheme: dark)">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/archivo-narrow.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c")}</script>
</head>
<body data-view="${view}">
<header>
  ${view === "home" ? `<h1 class="brand">${brand}</h1>` : `<div class="brand">${brand}</div>`}
  <nav>
    <a href="./" data-nav="home"${nav("home")}>Wheel</a>
    <a href="situation/" data-nav="situation"${nav("situation")}><span class="long">Describe a situation</span><span class="short" aria-hidden="true">Situation</span></a>
  </nav>
  <button id="find" type="button" aria-label="Search" aria-expanded="false"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button>
</header>
<main>
  <section id="stage" aria-label="Wheel of biases">
    <canvas id="wheel" tabindex="0" role="application" aria-label="Wheel of 188 biases. Use the arrow keys to move and Enter to open."></canvas>
    <div id="hub" aria-live="polite"></div>
  </section>
  <section id="panel">${body}</section>
</main>
<script src="data/biases.js"></script>
<script src="data/situations.js"></script>
<script src="data/sources.js"></script>
<script src="catalog.js"></script>
<script src="demos.js"></script>
<script src="wheel.js"></script>
<script src="app.js"></script>
</body>
</html>
`;
}
const write = (file, text) => { const f = path.join(__dirname, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

/* ---------- home ---------- */
const homeText = "188 cognitive biases on one interactive wheel, each explained in a sentence with an everyday example. Try experiments, or look up a situation of your own.";
const termSet = {
  "@type": "DefinedTermSet", "@id": setId, name: "Cognitive biases", url: SITE, description: homeText,
  inLanguage: "en", license: LICENSE, isBasedOn: CODEX,
};
const credits = `<p class="soft small gap">After the <a href="${CODEX}">Cognitive Bias Codex</a> by John Manoogian III, with categories by Buster Benson, based on Wikipedia's list. Shared under <a href="${LICENSE}">CC BY-SA 4.0</a>.</p>`;
write("index.html", page({
  at: "", view: "home", title: TITLES.home, social: "188 cognitive biases on one wheel", description: homeText,
  teaser: "Spin it, read what each one means, and try a few on yourself. Or describe something that happened and see which biases fit.",
  data: [{ "@type": "WebSite", name: "Cognitive biases", url: SITE, inLanguage: "en", license: LICENSE },
    { ...termSet, hasDefinedTerm: biases.map((b) => ({ "@type": "DefinedTerm", name: b.name, description: b.what, url: SITE + url(b) })) }],
  body: `<div class="stack">
<p>Every bias here solves a problem. There's too much to take in, too little of it makes sense, we have to act anyway, and we can't remember it all. So the mind takes shortcuts, and sometimes they lead somewhere silly.</p>
<details class="gap all"><summary>All 188 as a list</summary>
${sections.map((s) => `<h2>${e(s.title)}</h2>\n${s.groups.map((g) => `<h3>${e(g.text)}</h3>\n${links(g.items)}`).join("\n")}`).join("\n")}
</details>
${credits}</div>`,
}));

/* ---------- situation ---------- */
const situationText = "Describe a decision, an argument or a mistake in your own words and see which cognitive biases may have been at work, and why. Nothing you write is sent anywhere.";
write("situation/index.html", page({
  at: "situation/", view: "situation", title: TITLES.situation, social: "Which bias was it?", description: situationText,
  data: [{ "@type": "WebPage", name: TITLES.situation, url: SITE + "situation/", description: situationText, inLanguage: "en", license: LICENSE }],
  body: `<div class="stack"><h1>What happened?</h1>
<p>Describe a decision, an argument or a mistake in a few sentences.</p>
<ul class="list">${ctx.window.OBSERVATIONS.map((o) => `<li><strong>${e(o.text)}.</strong> ${Object.keys(o.why).map((n) => { const b = biases.find((x) => x.name === n); return `<a href="${url(b)}">${e(n)}</a>`; }).join(", ")}</li>`).join("\n")}</ul></div>`,
}));

/* ---------- one page per bias ---------- */
fs.rmSync(path.join(__dirname, "bias"), { recursive: true, force: true });
for (const b of biases) {
  const s = signs(b), i = biases.indexOf(b), step = (d) => biases[(i + d + biases.length) % biases.length];
  const link = SITE + url(b);
  write(url(b) + "index.html", page({
    at: url(b), view: "bias", title: b.title, social: b.name, description: `${b.what} ${b.example}`,
    data: [
      { "@type": "DefinedTerm", "@id": link, name: b.name, description: b.what, url: link, sameAs: b.wiki.includes("List_of_cognitive_biases") ? undefined : b.wiki,
        inDefinedTermSet: { "@type": "DefinedTermSet", "@id": setId, name: "Cognitive biases", url: SITE } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Cognitive biases", item: SITE },
        { "@type": "ListItem", position: 2, name: b.name, item: link }] },
    ],
    body: `<article class="stack" data-sec="${b.sec}">
<h1 class="c">${e(b.name)}</h1>
<p class="lead">${e(b.what)}</p>
<p>${e(b.example)}</p>
${s.length ? `<h2 class="gap">When to suspect it</h2>\n<ul class="list tight">${s.map((x) => `<li><strong>${e(x.text)}.</strong> ${e(x.reason)}</li>`).join("\n")}</ul>` : ""}
<h2 class="gap">Why we do it</h2>
<p>${e(b.group.text)}.</p>
<h2 class="gap">Close relatives</h2>
${links(related(b))}
<h2 class="gap">Sources</h2>
<ul class="list tight sources">${sources(b).map((x) => `<li>${e(x.who)}. ${x.url ? `<a href="${e(x.url)}">${e(x.title)}</a>` : e(x.title)}. ${e(x.where)}.</li>`).join("\n")}<li><a href="${e(b.wiki)}">Wikipedia</a></li></ul>
<p class="names"><a href="${url(step(-1))}">Previous</a> <a href="${url(step(1))}">Next</a></p>
</article>`,
  }));
}

/* ---------- for crawlers ---------- */
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", "situation/", ...biases.map(url)].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
write("llms.txt", `# Cognitive biases

> ${homeText}

The names and grouping follow the Cognitive Bias Codex by John Manoogian III and Buster Benson. Text is licensed under CC BY-SA 4.0: quote it with a link to the page.

- [Describe a situation](${SITE}situation/): ${situationText}

${sections.map((s) => `## ${s.title}\n\n${s.groups.map((g) => `${g.text}:\n\n${g.items.map((b) => `- [${b.name}](${SITE}${url(b)}): ${b.what} Example: ${b.example}`).join("\n")}`).join("\n\n")}`).join("\n\n")}
`);
write(".nojekyll", "");
console.log(`${biases.length} biases written for ${SITE}`);
