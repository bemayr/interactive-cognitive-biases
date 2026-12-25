# Interactive cognitive biases

https://bemayr.github.io/interactive-cognitive-biases/

All 188 biases of the Cognitive Bias Codex on one wheel, with a short explanation and an everyday example for each, and small experiments for some.

- **The wheel** opens up around the pointer. On a phone it becomes a dial you spin, with the whole wheel in small above it to show where you are. It can be arranged by why a bias happens, by where you meet it, or alphabetically.
- **Describe a situation** and it suggests the biases that may have been at work, with reasons, and lights them on the wheel.

## Running it

There are no dependencies. Open `index.html`, or serve the folder:

    python3 -m http.server 4188

After changing anything in `data/`, or the address of the site at the top of `build.js`, run

    node build.js

It writes `index.html`, a page for each bias in `bias/`, `situation/`, the sitemap and `llms.txt`. Don't edit those by hand.

## How a situation is matched

`data/situations.js` holds 36 plain observations, such as "Money, time or effort had already gone into it". Each has a pattern that recognises it in a text, and a few biases with a reason. Biases suggested by several observations rank higher. Any observation can be ticked or unticked by hand. Everything runs in the browser and no text is sent anywhere. Descriptions need to be in English.

## Editing

| File | Contents |
| --- | --- |
| `data/biases.js` | names, groups, explanations, examples, close relatives |
| `data/situations.js` | observations and example situations |
| `data/sources.js` | the studies behind the entries, with DOIs |
| `demos.js` | the experiments |
| `wheel.js` | layout, magnification and the mobile dial |
| `catalog.js` | turns the data into objects, for the page and the build |
| `app.js` | search, entries, situations |

## Credits

After the [Cognitive Bias Codex](https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg) by John Manoogian III, with categories by Buster Benson, based on Wikipedia's [list of cognitive biases](https://en.wikipedia.org/wiki/List_of_cognitive_biases). The names and grouping were adapted from it: redrawn as an interactive page, regrouped in two further ways, and given new explanations, examples and experiments.

## License

[CC BY-SA 4.0](LICENSE), the same as the codex. You may share and adapt this, including commercially, if you give credit and keep the license. The exception is the typeface, Archivo, which is under the SIL Open Font License (`fonts/OFL.txt`).
