# Figure spec for notes.junxiong.dev

Every figure is a fenced block rendered at **build time** — no runtime JavaScript
needed, and the source stays readable in `/raw/<slug>.md` for agents. Diagrams
and charts (`uipack`, `vega-lite`, legacy `d2`) become SVG with real `<text>`
nodes; the two data figures (`span`, `stack`, section 3) become responsive HTML
built from a YAML file. A malformed fence or data file **fails the build with a
clear error**, so a broken figure can never ship. Run `npm run diagrams` to check
your work.

Text after the language word becomes the caption. Always write one — it states
what the figure shows.

**Put the citation after a `|`.** It renders as a separate, smaller credit line
under the caption, so the source never competes with the point:

````
```vega-lite Prefill and decode differ by ~32x on the same box. | Source: llama.cpp DGX Spark benchmark thread, gpt-oss-120b MXFP4.
````

Every chart must have one. A figure whose numbers cannot be traced does not ship.

---

## 1. ```uipack — structural diagrams

Structural diagrams are drawn with [`ong6/uipack`](https://github.com/ong6/uipack), the same
parts as junxiong.dev: nodes, groups, lanes, orthogonal connectors and packets that move along
them. The fence body names a module under `content/figures/`; the caption rule above still
applies.

````
```uipack The API matches from token 0. An exact prefix hit is read at 0.1x; an edit forces a recompute.
cache-hit-miss
```
````

`content/figures/cache-hit-miss.tsx` exports a figure with `define({ alt, viewBox, children })`
from `./_shared`, drawn with uipack parts on an 8px grid. `npm run diagrams` renders it through
`uipack/static` into `content/diagrams/<hash>.{light,dark}.svg` in the blog's one diagram theme,
`notes` (`_shared.tsx`, `defineDiagramTheme`; its values are in STYLE.md, Component looks), motion
on, no frame and no painted canvas, so the article surface shows through and the figcaption stays
the caption. Change a colour once in `notes` and every figure follows; never set a colour in a figure. Start each file with the pragma line
`/* @jsxRuntime automatic @jsxImportSource react */` (tsx compiles the figures without a tsconfig and needs it).

Rules that carry over from the D2 days, now enforced by the render script: **viewBox 900–1150
wide and under 800 tall**, or the build fails. Desktop files are rendered for the 960px slot and
phone files for the 350px column, so uipack's parts never draw text under 11px there.

**Type: one scale, from `_shared.tsx`.** Desktop nodes take `{...T.node}` (19 / 13) or, in a dense
row or for a secondary box, `{...T.compact}` (16 / 13); connector labels, lane headers, group
titles and free text take `T.label` (13). Phone drawings take `{...TP.node}` (16 / 14) and
`TP.label` (14). Free text that is not a uipack part (a wall's name, a to-scale bar's caption) is
`<Text>` from `_shared.tsx`, which is floored like the parts; never a raw `<text>`. A step that
repeats over a node (decode, a forward pass, tool calls) is `<LoopAbove>`.

**Parts: use uipack's, never a local copy.** A sequence is `Node` participants with `Lifeline`,
`Message`, `SelfLoop` and `Activation`; a filter is a `Wall`, and a stop is a `Cross`. Questions,
gates, end states and the people who start a flow are `Node`s (a person with the `user` icon), not
uipack's `Decision`, `Outcome` or `Actor`: those label at 11px with no size option, which reads
weak beside this blog's 17px node labels (owner, 2026-11-19). A node's `strip` (`window`,
`terminal`, `file`, `store`) goes only where the box's type adds meaning, the same kind for the same
type across a figure. Icons come from uipack's set (`db`, `doc`, `model`, `tool`, `gateway`, `lock`,
`clock`, `browser`, `terminal`, `user`…); a name outside it draws nothing. The `user` icon is for
people only.

**Colour means something.** `kind` on a connector and its packet is `request` (blue, the main
flow), `change` (orange, async or a defect), `response` (green, a real return path) or `accent`
(the path that carries the figure's claim, in the theme's accent). A route the post recommends
keeps its colour (quant-decision's vLLM path); branches it does not recommend stay neutral; `accent` on a node or an
`Outcome` is the claim's end; `dashed` is a loss, an option or a note. Never two arrowheads on one
line; a return is a `Packet reverse`. One `Defs id` per figure, unique across the page. Write the
`alt` as the sentence a screen reader gets; it is the whole figure in words.

The page sets every figure label in the site sans (`.fig-diagram text` in `app/globals.css`), and
the `notes` theme's label face is the same sans, so the full-size files match the page; lay boxes
out for the sans.

On phones (600px and below) a figure keeps its desktop layout and scrolls sideways inside its own
box, under a "Swipe to see the whole diagram →" hint. `lib/rehype-figures.js` sets the scroll width
per figure so its smallest label renders at 11px, so a 12px label in a 1080 viewBox costs more swiping
than a 13px one. Charts behave the same way.

When a figure reads better stacked than swiped, add `mobile: { alt, viewBox, children }` to the same
module. Use a 320–600px-wide viewBox and stack the mechanism; the renderer writes a separate mobile
SVG and the site switches at 600px. It is shown unscrolled in a 350px column, so every label must
render at 11px or more there (14px in a 440 viewBox, which `TP` gives); the build fails otherwise. Do not solve phone
layouts by shrinking 1080px of labels.

Motion: every packet is SMIL, so the figure animates inline with no JavaScript. Keep two to four
packets per flow; a figure that moves everywhere says nothing.

## 1b. ```d2 — legacy structural diagrams

Still rendered if a fence exists; no article uses one any more. Prefer `uipack`.

D2, laid out with ELK. **Draw the mechanism, not its name.** A box labelled
"cache" says less than the prose; the path a request takes through it, and the
arrow that disappears when it is removed, say what words cannot.

### Working example — copy this shape

````
```d2 Prefill reads the whole prompt in one compute-bound pass. Decode then loops once per token, and every pass re-reads the entire model out of memory.
direction: down

prompt: Prompt\nN tokens {
  style: { stroke: "#6b6459"; fill: transparent; stroke-width: 1; font-size: 22 }
}

prefill: PREFILL\ncompute-bound\n\nOne N-row GEMM over every token\nat once. Saturates FLOPs. {
  style: { fill: "#e4edf9"; stroke: "#2a78d6"; stroke-width: 2; font-size: 22 }
}

step: DECODE\nmemory-bandwidth-bound\n\nOne 1-row matmul. One token out. {
  style: { fill: "#fbe8de"; stroke: "#eb6834"; stroke-width: 2; font-size: 22 }
}

prompt -> prefill: all N tokens { style: { stroke: "#6b6459"; font-size: 20 } }
prefill -> step: first token · TTFT { style: { stroke: "#6b6459"; stroke-width: 2; font-size: 20 } }
```
````

### Sizing — the rule that matters most

Figures break out of the text column into a **960px slot**. A diagram wider than
that is scaled down, and scaling is what makes labels unreadable.

**Target: 900–1150 wide, under 800 tall.** At 1150 the text still lands at ~17px;
at 400 wide and 1300 tall you get a thin ribbon that scrolls forever. Both are
failures, and the second is the more common one.

Check every diagram before you hand it back:

```
npm run diagrams
grep -o 'viewBox="0 0 [0-9]* [0-9]*"' content/diagrams/*.svg
```

**How to hit the target:**

- **`direction: right` is the default.** Vertical stacking is what produces
  1300px-tall ribbons.
- **Collapse loops into a self-edge.** `decode -> decode: every pass re-reads…`
  removes a whole node and a rank. This single change took one diagram from
  399x1016 to 1030x254.
- **Node labels: at most 4 short lines.** In a horizontal layout the longest
  line sets the node width, and three verbose nodes hit 1900px.
- **Too wide?** Shorten labels, or drop a node. Do not switch to vertical — you
  will trade a readable wide diagram for an unreadable tall one.
- **Two-panel comparison?** Stack the panels with `direction: down` at the top
  level and give each container `direction: right`.

### Other rules learned the hard way

- **`font-size: 21` on nodes, `19` on edge labels.** Smaller disappears once the
  SVG is scaled.
- **Never use `|md` blocks.** They collapse multiline text to one line and drop
  the node's box. Use `\n` in a plain label.
- **Avoid deep nesting.** One level of container for a labelled panel is fine;
  nesting beyond that routes edges through parent boxes.
- **Keep edge labels to 1–3 words** unless the edge is the point. Parallel edges
  with long labels collide.
- **Never set a `font-family`,** and never add `sketch: true`.

### Palette — use these hexes only

| Role | Stroke | Fill |
|---|---|---|
| Neutral / input | `#6b6459` | `transparent` |
| Emphasis 1 (blue) | `#2a78d6` | `#e4edf9` |
| Emphasis 2 (orange) | `#eb6834` | `#fbe8de` |
| Emphasis 3 (green) | `#1baf7a` | `#e0f4ec` |
| Callout on a fill | `#eb6834` | `#fffdf9` |

Colour must **mean** something — the two things being contrasted, the hop under
discussion. Do not colour boxes for decoration. D2 bakes a dark palette into the
same file automatically, so ignore dark mode.

---

## 2. ```vega-lite — charts

A Vega-Lite v6 spec as JSON. A shared config already sets the site fonts,
palette, gridlines and a transparent background — **do not set colours, fonts or
background yourself.**

### Working example — copy this shape

````
```vega-lite Prefill and decode differ by ~32x on the same box. Source: llama.cpp DGX Spark thread.
{"title":{"text":"Same box, same weights: prefill vs decode","subtitle":"DGX Spark, gpt-oss-120b, llama.cpp."},
 "height":{"step":38},
 "data":{"values":[{"phase":"Prefill (pp2048)","v":1956},{"phase":"Decode (tg32)","v":60.57}]},
 "encoding":{
   "y":{"field":"phase","type":"nominal","sort":"-x","title":null,"axis":{"labelFontSize":13}},
   "x":{"field":"v","type":"quantitative","title":"tokens / sec","axis":{"grid":true}}},
 "layer":[
   {"mark":{"type":"bar","height":24},"encoding":{"color":{"field":"phase","type":"nominal","legend":null}}},
   {"mark":{"type":"text","align":"left","dx":8,"fontWeight":600,"fontSize":13},
    "encoding":{"text":{"field":"v","type":"quantitative","format":",.4~f"}}}]}
```
````

### Rules

- **Put `color` on the bar layer only, never at the top level.** At the top
  level it also paints the value labels, and text must never wear a series
  colour.
- **Always add the text layer with direct value labels.** The light-mode palette
  sits below 3:1 contrast on this site's surface, so labels are required, not
  optional.
- **`"height":{"step":38}`** for horizontal bars. A fixed `height` crushes rows.
- **Horizontal bars for anything with long labels** (model and hardware names).
  Sort with `"sort":"-x"`.
- **One axis, always zero-based for bars.** Never two measures with different
  units on one chart. Two units → two charts.
- **Put the source after the `|` in the caption**, not in the subtitle. Use the
  subtitle for what the reader needs to read the chart correctly — the machine,
  the model, the units, "lower is better".
- **Show the data you have.** If the article cites six comparable numbers, chart
  six, not two. A two-bar chart of numbers the sentence already states is
  decoration; the chart earns its place by showing a shape or a spread.
- If lower-is-better (perplexity), say so in the subtitle — a bar chart implies
  bigger-is-more.
- 2–7 bars. More is a table.
- **Watch what the colour implies.** Vega assigns hues in alphabetical order of
  the category, which can land green on the expensive option and orange on the
  cheap one. If a reader would read the palette as good/bad, pin it:
  `"scale":{"domain":["read","base","write"],"range":["#1baf7a","#2a78d6","#eb6834"]}`
- **Keep the subtitle under ~86 characters per line.** Longer is wrapped for you,
  but a very long subtitle still eats the width the plot needs.
- Axis labels get 300px on the y axis before truncating, set centrally. You do
  **not** need `labelLimit` in your spec. Long hardware and model names are fine;
  a full sentence is not.
- A layered chart with an explicit `"sort":[...]` array logs a
  `Domains that should be unioned has conflicting sort properties` warning. It is
  cosmetic and the rendered order is correct — ignore it.

---

## 3. ```span and ```stack — data figures from YAML

Two [`uipack/charts`](https://github.com/ong6/uipack/blob/main/docs/charts.md) components for
articles that walk the AI stack. They are HTML and CSS rather than SVG: they reflow to the
container instead of scaling, and every interaction (expand, filters, opening a row or band) is a
native radio, checkbox or `<details>`, so they work with JavaScript off. The fence body names a data
file under `content/data/` without its extension; the caption rule above still applies.

````
```span Each bar is the run of layers a company sells into; the solid cell is its main layer. | Source: company sites and deal announcements, linked from each row.
ai-stack
```

```stack Ten layers, bottom-up, each with what it runs short of. Choose a layer to jump to its section.
ai-stack-layers
```
````

| Fence | Component | Data file |
|---|---|---|
| `span` | `SpanChart`: rows (companies, harnesses…) against layers as columns, with search and filters by layer and size | `content/data/<name>.yaml` with `layers`, `zones`, optional `sizeTiers` and `unsizedTier`, optional `labels`, and the rows under `companies` or `items` (each file's header comment documents its fields) |
| `stack` | `LayerStack`: the layers bottom-up, each one a link to its section, with rails for what runs beside them | `content/data/<name>.yaml` with `zones` (optional `note`), `layers`, `rails`, `brackets`, and optional `sectionHeads` |

`npm run diagrams` (and so `prebuild`) runs `scripts/render-charts.tsx`, which loads the YAML, maps it
onto the component's props, renders it with `renderToStaticMarkup` and writes
`content/diagrams/<hash>.html`. `lib/rehype-figures.js` inlines that file in the usual
`.fig > figure > figcaption` structure, in the standard 56rem figure slot, with no full-size link,
motion control or swipe hint; the span chart chooses full labels, `short` labels or `abbr` codes for
its column headers by the width it gets (in the 56rem slot: a name column and `short` words; on
phones: codes). Both render with `headingLevel: "none"`, so their group and zone labels stay out of
the article's outline. The
chart's `id` is the data file's name, so a data file can appear once per article. The site maps its
palette onto the `--uipack-*` properties in `app/globals.css` (`.fig-html`), and
`app/article-content.js` adds the optional keyboard enhancement (`enhanceSpanChart`).

**Mapping (`span`).** Each company becomes a row: `href` is `https://<domain>`, `logo` is
`public/logos/<id>.png` or `.jpg` if that file exists (otherwise a monogram), `value` is
`valuation.usdB`, the size tier is the first `sizeTiers` entry whose `minB` it reaches (with no
figure, `usdB: null`, the row goes in `unsizedTier`, the last chip), and the label is
`valuation.display` if set (such as "part of Microsoft" or ">$1B"), else `$4.3T`, `$17.5B`, `$60B` or
`$350M`, else the row's `valueLabel` (a plain label for charts whose value is not money, such as a
licence), else `—`. Layers pass their `short` label through and stack zones their `note`. Any company
with a `status` other than `shutdown` counts toward the chart's "Deals" filter. The key explains tags
as "model type" and values as "market cap or valuation" unless the file's `labels` says otherwise;
`labels` also renames the row noun (`company: Harness`, `find: Find a harness`). The date in the
footer is the file's `asOf`.

**Mapping (`stack`).** The diagram shows layers only: a layer's `metric` never reaches it. With
`sectionHeads: true`, every layer and rail must link to its own heading, and the build puts a
header strip (uipack/article `LayerHead`: the layer's number, its zone, its `metric` and a "↑ Map"
link back to the diagram) just above that heading. It fails if a linked heading is missing.

**The build fails** on YAML syntax errors, an unknown field (it suggests the nearest real one, so
`feautred` is caught), a wrong type, anything the component rejects (unknown layer or tier, duplicate
id, a status without its counterparty), an in-page link in a chart that matches no heading of the
rendered article (the `stack` bands link to `###` headings by their rehype-slug ids, such as
`#power-and-sites`), and a chart id that collides with another id on the page.

**Logos are never fetched by the build.** `npm run logos` downloads a favicon for each company with
a `domain` and no logo yet, verifies it (PNG or JPEG signature and dimensions, at most 200 KB, at
least 24px, not the service's generic globe) and writes it to `public/logos/<id>.png` or `.jpg`.
Look at every new file before committing it; delete any that is wrong or unreadable at 20px and add
its id to `content/data/logo-rejects.txt` so the next run skips it.

### ```slider — stepped sliders: what each notch adds and costs

A fence that names a data file under `content/data/` renders uipack/article's `StepSlider`: one to
three tracks, each a row of notches; choosing a notch shows what that level adds and costs, and one
notch per track can be marked (`mark`, labelled by `markLabel`). Native radios and CSS only
(`:has()`, with every step listed where it is unsupported), so it works with JavaScript off. It sits
in the standard figure wrapper with the usual caption and `|` source.

````
```slider Move each track to see what a notch adds and costs. | Source line.
harness-levels
```
````

The YAML holds `label`, optional `note`, `markLabel`, `addsLabel`, `costsLabel`, and `tracks`
(1–3, each `id`, `label`, optional `mark` and `defaultStep`, and `steps`, 3–7, each `id`, `label`,
`adds`, `costs`). `scripts/render-charts.tsx` fails on an unknown field; uipack fails on bad ids,
counts outside the limits or a `mark` naming no step. Every line restates the article.

### ```notes — clusters of the site's own articles

A fence that lists the site's own articles renders as a cluster of link cards (uipack/article
`NoteCluster`): title, description, date and reading time come from each article's frontmatter, the
text after the colon is the card's kicker (the layer or topic), and the caption is the cluster's
label. Clusters stay on the text column (the site overrides uipack's wide 56rem slot) and use the
site's card look: the contents box's surface and border, serif titles, sans meta.
A draft renders as a dashed "Coming next" card with no link until it is published. An unknown slug
fails the build.

````
```notes My notes on serving and product
prefill-vs-decode: Inference
context-engineering-for-coding-agents: Harness
```
````

Group links to your own articles in one cluster where a section or zone ends, rather than scattering
them through "Go deeper" lines; mention one inline only where the prose relies on it. Don't end an
article with a cluster that is only a related list: every article page gets an automatic "Related
notes" list (see README), and it skips any article already shown in one of the page's clusters.

### Labelled paragraphs

`lib/rehype-article-parts.js` turns four bold labels into uipack/article blocks, so the Markdown stays
plain: `**Learn:** a · b · c` becomes square term tags, `**What changed:**` a ruled note,
`**Self-test:**` a question callout, and `**Go deeper:** a; b; c` link rows with their domains (an item
holding exactly one link becomes a row; anything else stays inline below the rows). The site maps its
palette for these on `.prose`, and `app/[slug]/page.js` imports `uipack/article.css`.

### Adding a company

1. Add a block under `companies:` in `content/data/ai-stack.yaml` (order does not matter): `id`,
   `name`, `domain`, `primary`, `also`, `tags`, `note`, `source`, `valuation`, and `featured` or
   `status` if they apply. Bump `asOf` if you re-checked the placements.
2. `npm run logos`, then open the new file in `public/logos/` and delete it if it is wrong.
3. `npm run build`. It re-renders the chart from the YAML and stops with the file and field if
   anything is off. Update any count the article states (for example "158 companies").

---

## Hard content rules for both

- **Invent no data.** Every number must already appear in the article with its
  citation. Not already there and sourced? You may not chart it.
- **The figure must earn its place.** It should show something the prose cannot
  say as fast — a ratio, a shape, a flow. If a sentence says it quicker, delete
  the figure.
- **2–3 figures per article.** Place each right after the paragraph it
  illustrates, blank line before and after. Do not restate it in the next
  paragraph.
- Change no other prose except a short lead-in clause if needed.
