/* Turns the text in data/ into objects. Used by the page and by build.js. */
window.CATALOG = (() => {
  const PLACES = { m: "Shopping and money", w: "Work and decisions", p: "Judging other people", s: "Judging yourself", b: "News, numbers and beliefs", r: "Remembering" };
  const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const sections = [], biases = [], byId = new Map(), byName = new Map();
  for (const line of window.BIAS_TEXT.trim().split("\n")) {
    if (line.startsWith("# ")) {
      const [id, title] = line.slice(2).split(" | ");
      sections.push({ id, title, groups: [] });
    } else if (line.startsWith("> ")) {
      sections.at(-1).groups.push({ text: line.slice(2), items: [] });
    } else {
      const [name, wiki, place, what, example] = line.split("|");
      const section = sections.at(-1), group = section.groups.at(-1);
      let id = slug(name);
      if (byId.has(id)) id += "-in-memory";
      const b = { id, name, place, what, example, sec: section.id, section, group,
        title: name + (id.endsWith("-in-memory") ? " in memory" : "") + ": meaning and example",
        wiki: "https://en.wikipedia.org/wiki/" + (wiki || name.replace(/ /g, "_")).replace(/\?/g, "%3F") };
      group.items.push(b); biases.push(b); byId.set(id, b);
      if (!byName.has(name)) byName.set(name, b);
    }
  }
  const related = (b) => {
    const out = new Set();
    for (const set of window.BIAS_LINKS) { const names = set.split(", "); if (names.includes(b.name)) names.forEach((n) => out.add(byName.get(n))); }
    for (const o of out) if (o.name === b.name) out.delete(o);
    return [...out];
  };
  /* Situations in which a bias is typically found, with the reason. */
  const signs = (b) => window.OBSERVATIONS.filter((o) => o.why[b.name]).map((o) => ({ text: o.text, reason: o.why[b.name] }));
  const sources = (b) => (window.SOURCES[b.name] || "").split(" ").filter(Boolean).map((k) => {
    const [who, title, where, doi] = window.STUDIES[k];
    return { who, title, where, url: doi && "https://doi.org/" + doi.split("/").map(encodeURIComponent).join("/") };
  });
  const TITLES = { home: "Cognitive biases: all 188 on an interactive wheel", situation: "Which cognitive bias was it? Describe a situation" };
  return { PLACES, sections, biases, byId, byName, related, signs, sources, TITLES };
})();
