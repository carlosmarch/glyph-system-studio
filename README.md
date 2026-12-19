# Glyph System Studio

Compose glyphs from three shapes and seven relations, and watch them render live.

**Live:** [glyph-system-studio.netlify.app](https://glyph-system-studio.netlify.app/)

Glyph System Studio is a standalone editor for the shape grammar behind the writing glyphs on [carlosmarch.es](https://carlosmarch.es/playground/shape-grammar). Add shapes, relate them, drag them around, restyle them. The formula is read back from the canvas as you work, and the result exports as SVG or as an entry for the portfolio's `glyphs.ts`.

## The grammar

| Primitive | Symbol | Means |
|---|---|---|
| Circle | `●` | A signal: an idea, a topic, a point of attention |
| Triangle | `▲` | Change: something moving, acting or rising |
| Square | `■` | Structure: a framework, a rule, a base |

| Relation | Notation | Reads as |
|---|---|---|
| Connect | `A — B` | Leads to, works with (ink line, nodes at both ends) |
| Coil | `A ∿ B` | Keeps circling back, iterates with (a connect line that loops) |
| Spark | `A ↯ B` | Friction, pushes against (a connect line of sharp spikes) |
| Stack | `A / B` | Built on, depends on |
| Nest | `A ⊂ B` | Contains, is part of (A drawn in ink inside B) |
| Overlap | `A × B` | Shared ground (A outlined across B) |
| Anchor | `A \| B` | Flags, derives from (small A tethered above B) |

Fill carries the shape, ink carries the relation. At most 5 shapes, inside a 200 × 100 box.

### Connections: connect, coil and spark

Connect, coil and spark are the three **connections**: two peers side by side, joined centre to centre by an ink line with a node at each end. They differ only in how the line runs, and so in what the link means:

- **Connect** `—` — a straight line. The parts lead to each other or work together.
- **Coil** `∿` — the line rolls into round loops between the shapes. The parts keep coming back to each other: iteration, feedback, a cycle.
- **Spark** `↯` — the line runs as a zigzag of sharp spikes. The parts rub against each other: friction, tension, a charge.

They behave alike everywhere else. All three bind loosest and chain left to right (`● ∿ ▲ / ■` reads as `● ∿ (▲ / ■)`), fan out (`● ↯ {▲, ■}`), and close a loop when the first shape repeats; each line keeps its own operator, so `● ∿ ▲ — ■ ↯ ●` is a loop. The loops or spikes fill only the middle 60% of the line, so it still runs straight into each node, and a longer line gets more of them, never bigger ones. Coil and spark place the shapes further apart than connect (32 units instead of 16) so the pattern has room.

A line on the canvas is never both styled and an anchor: a coiled or sparked line always reads as that connection.

## The workspace

Laid out like Figma:

- **Left panel** — the main menu (logo: File, Edit, View, Export), the glyph's name (click to rename), and **Layers** / **Assets** tabs. Layers lists the shapes topmost first; Assets holds your saved glyphs and the presets.
- **Canvas** — the formula on top (click it to type one), the glyph on a grey workspace with its name on the top-left corner (click to rename), and a floating toolbar at the bottom: add circle, triangle or square, random glyph, clear, undo and redo. Click empty workspace to deselect. The `?` button lists the shortcuts.
- **Right panel** — Save and Share up top, then **Design** (the selected shape's primitive, role and X/Y/W/H — drag a letter to scrub — then palette, colours, stroke, canvas and export) and **Relate**.

## What you can do

- **Shape** — add circles, triangles and squares; change primitive, role (body, outline, nested mark), position and size. Drag on the canvas; a body carries its nested marks.
- **Relate** — pick A, a relation and B (the three connections sit on the first row, the four placement relations on the second). B stays put and A is re-placed so the pair reads as that relation. The panel lists every relation the grammar reads off the canvas.
- **Style** — palettes (the reference, the portfolio pastels, Paper, Night, and four poster stocks: Vermilion, Blush, Cream, Stone, and three Frost palettes — Frost lilac, Frost blush, Frost stone — that match the portfolio's writing glyphs), custom ground/fill/ink with second and third body colours when a palette has them, a **Frosted glass** switch (bodies fade from their colour to clear with grain and a soft blur, overlaps multiply; grain and blur follow the zoom and the export size), hand-drawn wobble, ink stroke and wobble seed.
- **Presets** — the 3 primitives, any of the 63 matrix pairs (9 ordered pairs × 7 relations), the 12 reference compounds (Chain, Pillar, Totem, Core link, Branch, Hub, Shelter, Eclipse, Beacon, Lantern, Keystone, Relay), and 47 topic compounds shelved by theme — Design (token tiers, atomic design, theming…), Code, Systems, Agents & LLMs (context window, retrieval, tool call, skill…), Writing (outline, thesis, citation, revision…), Research (experiment, synthesis, triangulation…), Nature, Culture and Poster (the marks of a wheat-paste poster wall: Crossing, Frame, Peaks, Sunburst, Whorl, Hourglass, Quatrefoil, Plus, Tuft). Filter the shelf by topic.
- **Live formula** — the glyph written in notation and grouped the way you type it (`▲ | (○ × ■) — ●`), with the same rule checks the portfolio build runs. A fan takes one operator, so when lines of different kinds leave the same shape, the odd ones out are listed as parts of their own.
- **Type a formula** — click the formula and write one; the canvas builds it as you type. `Enter` keeps it, `Esc` puts the canvas back. An insert bar types the symbols for you, or use ASCII: `c t s` for shapes, `- ~ z / < x |` for relations (`~` is coil, `z` is spark). Group with `( )`, fan out with `{ }`, separate parts with `·` or `,`. Stack, nest, overlap and anchor bind tighter than connect: `● — ▲ / ■` reads as `● — (▲ / ■)`.
- **Undo/redo**, keyboard nudging, and a **share link**: the whole glyph lives in the URL hash.
- **Export** — download or copy SVG, or copy a ready-to-paste `glyphs.ts` entry.

## Keyboard

| Key | Action |
|---|---|
| `⌘Z` / `⇧⌘Z` (`Ctrl` on Windows/Linux) | Undo / redo |
| `C` / `T` / `S` | Add a circle / triangle / square |
| `R` | Random glyph |
| `⌘S` | Save |
| Arrow keys (`⇧` for ×5) | Nudge the selected shape |
| `⌫` / `Delete` | Delete the selected shape |
| `Esc` | Deselect |

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · [shadcn/ui](https://ui.shadcn.com) (new-york, neutral) on Radix · [Motion](https://motion.dev) for the live canvas: springs between states, enter/exit, and line drawing. Motion respects `prefers-reduced-motion`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build to dist/
npm run lint
```

Deploys on Netlify as-is: `netlify.toml` sets the build command, `dist/` as the publish folder and Node 22. Import the repo in Netlify and keep the defaults.

Add more shadcn components with `npx shadcn@latest add <component>` — `components.json` is set up.

## Layout

```
src/
  lib/grammar.ts       model, relations, inference → formula, validation, GlyphSpec in/out
  lib/formula.ts       formula parser + layout (notation → glyph)
  lib/presets.ts       palettes, primitives, matrix pairs, compounds
  lib/frost.ts         frosted-glass gradients, grain-and-blur filter, body colours
  lib/export.ts        SVG, glyphs.ts snippet, share-link encoding
  hooks/use-history.ts undo/redo with transient updates for dragging
  components/glyph-canvas.tsx  live Motion canvas + static thumbnails
  components/panels/   Layers, Shape, Relate, Style, Presets, Saved
  components/ui/       shadcn/ui components
```

## Portfolio interop

`toSpec()` and `fromSpec()` use the same `GlyphSpec` shape as the portfolio's `src/content/glyphs.ts`:

```ts
{ f: SpecShape[]; o: SpecShape[]; k: SpecShape[]; l: SpecLine[] }  // fill · outline · ink · lines
```

A line is `[x1, y1, x2, y2]` for a straight connect or anchor. A coil or spark adds the style as a fifth item: `[x1, y1, x2, y2, "coil"]`. In the doc model that's `Link.style`. Both repos draw the styled line with the same `linePath()` (in `lib/grammar.ts` here, `src/lib/glyph.ts` in the portfolio), so a glyph looks the same on the canvas, in the exports and on the site. Keep the two in step when you change one.

**Export → Copy glyphs.ts entry** gives you an entry to paste in. Fill in its `reading`, and the portfolio's `check-glyphs` validates it on the next build.
