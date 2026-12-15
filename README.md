# Angel Xu

A static personal site with an interactive illustrated homepage, a Three.js garden and bilingual essays.

```
site/      <- the published site
  index.html                         illustrated homepage, writing and bio
  garden/                            interactive 3D garden
  writing/agentic-robotics/          the essay in English
  zh/writing/agentic-robotics/       the same essay in Chinese
  assets/css/site.css                all styles
  assets/js/cover.js                 illustrated homepage interactions
  assets/js/flight.js                original 3D hero, retained for comparison
  assets/js/world.js                 bundled Three.js garden and MIT licence
  assets/js/sky.js                   shared day and night controls
  assets/js/garden.js                camera controls and fallback views
  assets/fonts/                      Space Grotesk, Archivo, Source Serif 4 and Caveat, with OFL licences
  assets/img/                        cover art, figures and garden stills (WebP)
  favicon.svg, 404.html, .nojekyll
source/    <- what the site is generated from
  content/                           the essays in Markdown (<slug>.md and <slug>.zh.md)
  build.py                           settings + Markdown -> HTML pages
  identity.py                        cat mark, favicon and icons
  requirements.txt                   the one Python library the build needs
  world/                             source of both 3D scenes (plain JavaScript modules)
  package.json                       bundles world/ into site/assets/js/world.js and flight.js
.github/workflows/pages.yml          rebuilds the pages and 3D scene, then publishes to GitHub Pages on every push to main
```

## Preview it on your laptop

```
cd site && python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the disk won't run the 3D scene, because browsers block script modules on `file://` pages.

## Publish

The site is hosted on Vercel (project `angelxu` in the `maxing999` account), built from this repository. The repository belongs to the `annngelx` organization.

- Primary website: https://angelxu.ai/
- Repository: https://github.com/annngelx/annngelx.github.io
- Vercel project: https://vercel.com/maxing999s-projects/angelxu

Every push to `main` deploys to production on Vercel. Pushes to other branches get their own preview link, shown on the commit in GitHub. To publish an update from this folder:

```
git add README.md vercel.json .github source site
git commit -m "Update site"
git push
```

Vercel runs `source/vercel-build.sh` (see `vercel.json`): it builds the 3D module first, then the pages, and serves `site/`. A failed build leaves the previous deployment in place.

**Caching.** Every link to a file under `assets/` carries `?v=` plus a hash of the file's contents (`ver()` in `source/build.py`, which also rewrites the font and image URLs in `site.css`). `vercel.json` lets browsers keep anything under `/assets/` for a year, so repeat visits load the scene, textures and fonts from the browser. Pages themselves are rechecked on every visit. If you add an asset, link it through `ver()` or it may stay cached in its old form.

**Domain.** DNS for `angelxu.ai` is in Cloudflare, DNS only (not proxied): the apex is an A record to `216.198.79.1` and `www` is a CNAME to `f3ae834d44949e1b.vercel-dns-017.com`. Vercel redirects `www` to the apex and issues the HTTPS certificate. `SITE_URL` at the top of `source/build.py` supplies the canonical, language-alternate and share URLs.

**GitHub Pages** still deploys the same build from `.github/workflows/pages.yml` and keeps `angelxu.ai` as its custom domain, which makes `annngelx.github.io` redirect to angelxu.ai. To return to GitHub Pages, point the apex back to `185.199.108.153`, `.109`, `.110` and `.111` (plus AAAA `2606:50c0:8000::153` to `8003::153`) and `www` to `annngelx.github.io`.

## Homepage

The homepage opens in orbit above Earth. Use “Say hi!” with a tap, click or the keyboard to cycle through a high five, a yawn, a cuddle, a daisy, a sun hat, a headset, peekaboo and a wink. Brushing the kitten’s forehead with the pointer triggers a cuddle. The About illustration links to the interactive 3D water garden.

Writing lists all published essays. The count includes each essay once, even when both languages are available. The footer repeats the main navigation.

The cover uses transparent portraits of the kitten and duckling over a render of their original platform. `site/assets/img/friends-0.webp` is the resting pose and `friends-1.webp` through `friends-8.webp` are the reactions. Update their descriptions in `site/assets/js/cover.js` if you change their order. Rebuild the pages to update the image hashes. The page works without WebGL and respects reduced motion. The original 3D hero and its poses remain in the repository and are no longer downloaded by the homepage.

The portraits, sky backgrounds, robot hand, coffee and sleeping kittens and the illustration for the 404 page were created using OpenAI ImageGen.

Edit the following in `source/build.py` and run `python3 source/build.py` after installing the dependency in `source/requirements.txt`.

- `LEDE` and `ABOUT` hold the introduction and biography in HTML.
- `TOPICS` holds the English and Chinese category names. Each entry in `ARTICLES` can use one as its `topic`.
- `LINKS` holds public profile names and URLs. Empty addresses are omitted.
- `ARTICLES` accepts an optional `cover` path relative to `site/`. Use `intro` in the language entry for a short homepage summary. It defaults to `dek`, which also appears on the article page.

The site opens in dark mode by default. The sun or moon button remembers a visitor’s choice across pages and visits. Preview either theme with `?time=day` or `?time=night` without changing the saved preference.

## Essays in English and Chinese

- English text is `source/content/<slug>.md`; the Chinese version is `source/content/<slug>.zh.md`. An essay with only one of them is published in that language alone, and the home page links to that version.
- Add the essay to `ARTICLES` in `build.py` with its date and a title and summary per language, then run `python3 source/build.py`.
- English pages live at `writing/<slug>/`, Chinese ones at `zh/writing/<slug>/`. Each links to the other from the top bar and the sidebar, and the home page lists both.
- In the Chinese file, end each heading with the English heading's id, like `## 1. 分层编排 {#1-layered-orchestration}`. Switching language then lands the reader on the same section.
- Chinese pages use the reader's system Chinese fonts (PingFang on Apple devices, YaHei on Windows), because Chinese web fonts are several megabytes each.
- The landing page itself is in English only.
- Chinese translations follow the editorial rules in `source/content/AGENTS.md`: natural Chinese prose, original English technical terms and names, and unchanged evidence and citations. The current essay keeps its original English title on both language pages; its Chinese metadata sets `title_lang="en"` for correct language tagging.

How the Markdown is laid out for reading:

- Titles and summaries share the reading column. The illustrated cover extends beyond it on wider screens.
- A bold line on its own (`**Key evidence**`) becomes a small heading for the list or passage under it. A bold sentence that ends in a full stop stays ordinary bold text.
- The six-column comparison uses paired cards when the table has less than 64rem of space. At viewport widths up to 40rem, every table uses a single column of cards and the four-approaches diagram scrolls sideways.
- On small screens the sticky header holds the contents, reading progress, language and theme controls.

## The article sidebar

The sticky article header carries the home link and avatar. The sidebar holds the essay title, language switch, contents tree, reading progress, copy-link action and a jump back to the title.

Article links jump directly to their sections. On wide screens closing Contents redistributes its space equally on both sides of the article. This keeps figures, tables and line breaks the same size and preserves the reading position. To check it, open `/writing/agentic-robotics/#side-by-side` at 1152px and 1440px, then close and reopen Contents. The heading should stay below the header at the same vertical position. Scroll into a paragraph and repeat with the same URL.

- The tree is built from the essay's `##` and `###` headings each time you run `build.py`, so new essays get it with no extra work. Sub-headings fold under their parent and open when the reader reaches them.
- The arrow at the top hides the sidebar; a small "Contents" button brings it back. The choice is remembered on that device.
- On screens narrower than a laptop it becomes a drawer, opened from the same "Contents" button, which also shows the percentage read.
- Without JavaScript the tree still works as plain links; with "reduce motion" on, nothing slides or smooth-scrolls.
- On phones the drawer keeps keyboard focus inside it and pauses background scrolling. Escape, the close button, or the backdrop returns focus to Contents; choosing a section moves focus to that heading.

The text, sidebar and language switch live in `source/build.py`. The cat is in `source/identity.py` and the styling is in `site/assets/css/site.css`.

## The garden

Visit `/garden/` for the real-time scene. A white and gold robotic arm engraves constellations onto a globe in a marble rotunda. The cat watches from a stepping stone. Visitors can change the camera without restarting the scene. Links ending in `?view=cat` or `?view=globe` open the corresponding close-up. Escape returns home.

- **The arm and the globe.** The arm glides in, presses a star into the marble, drags a gold line to the next one, lifts away, and the globe turns the finished constellation toward the room. Joint targets follow minimum-jerk curves and then pass through springs, so the arm overshoots slightly and settles. Fresh marks glow, then cool to gold inlay.
- **Armillary spheres.** A large one hangs under the dome and smaller ones stand on the dais and the walkway; every ring keeps its own slow time. The hanging one flares and spins up when the fighters pass.
- **Ships.** A capital ship with a turning ring hangs beyond the arches. Two shuttles fly between it and a far pier. A pair of fighters comes in over the dome about every 27 seconds and drops through the view of the centre arch.
- **The cat.** Head and ears follow the ships, the right paw reaches up for them, the tail carries a wave from base to tip, and the scarf tails are simulated cloth.
- **Beyond the garden.** Commuters, slow cargo carriers, water skiffs and maintenance craft cross at several depths outside the dome, with closer routes visible through the central arches.
- **Workbench and landscape.** A crescent marble desk holds a constellation chart, brass drafting tools and a shaded lamp. The distant woodland has branching trunks and porous leaf sprays; the falls split into turbulent streams, foam and drifting mist.
- **Water and plants.** The pool is a true mirror with slow ripples. Hanging vines and wisteria sway in a shared wind field; petals drift down and float; lily pads and lotus sit on the water. By day there are butterflies and a far flock of birds; at night fireflies, lit lanterns, and white roses and lotus that glow.
- **Camera.** The first flight lasts 4.5 seconds and plays once per tab when session storage is available. Selecting Garden, Cat or Globe during the flight skips directly to that view. Later changes ease into the next angle. The scene keeps running while daylight changes.

The camera controls work on still images while the scene loads. The selected view carries over to the live scene. If rendering fails or takes longer than 20 seconds, the controls keep working on stills. The loading message changes after four seconds without a first frame.

Three quality tiers adapt to hardware and rendering speed. With reduced motion, data saver or no WebGL 2, the same controls select stills from the scene. The explicit `?still=9` and `?manual` capture modes still request WebGL. Portrait framing leaves room above and below for the controls.

The posters in `site/assets/img/world-*.webp` cover both moods, portrait and landscape, the opening shot and each camera position. After a camera change, recapture matching frames by opening `/garden/?still=9&q=high&time=day` and its night counterpart. For the stills in this edition the controls were hidden, with the desktop viewport set to 1664 × 1000 and the phone viewport to 430 × 858 at 2× pixel density.

The garden page preloads the 3D module and `world-marble.webp`. The 1024px texture caches the procedural marble. If it fails to load the scene generates the texture locally. When changing `marbleTexture()` in `util.js`, regenerate the baked image from the canvas and encode it as lossless WebP.

The close-up details include machined joint fasteners, bevelled armillary rings with calibration marks, veined marble and a scarf with a small star clasp. Spring integration uses small substeps to keep weight and overshoot consistent across frame rates. Fighter choreography, camera shake, wind impulses, water ripples and character reactions keep their original strength.

Handy while tuning: add `?q=low`, `?q=mid` or `?q=high` to force a tier, or `?still=12` to freeze the scene 12 seconds in. These combine, for example `?time=night&still=12`.

### Changing the scene

The scene's source is in `source/world/`:

| File | What it holds |
| --- | --- |
| `ground.js` | `L`, the table of where everything stands |
| `atmo.js` | the two moods (one table of light, sky, fog and glow settings each), the sky, haze |
| `garden.js` | dais and stepping stones, the rotunda and dome, far mountains, the waterfall cliff, the shuttle pier |
| `ornament.js` | carved arch trim, botanical relief, capitals, cornice mouldings and globe-plinth supports |
| `landscape.js` | instanced woodland, layered waterfall streams, foam and mist |
| `workbench.js` | marble desk, drafting tools, chart, lamp and platform joints |
| `instruments.js` | the arm, the globe and its engraving, the armillary spheres |
| `flora.js`, `life.js` | vines, lily pads, lotus, roses; dust, petals, birds, butterflies, fireflies |
| `water.js` | the mirror pool |
| `kitten.js`, `eyes.js`, `fur.js` | water garden kitten geometry, coat, face and expressions |
| `cover/kitten.js`, `cover/fur.js` | original homepage kitten and coat |
| `flight.js`, `duck.js` | homepage scene, duckling, lighting and eight reactions |
| `cat.js` | garden cat movement, scarf cloth, tail and the small companion drone |
| `ships.js` | capital ship, shuttles, fighters and their flight paths |
| `exterior.js` | commuter, freight, water-skiff and maintenance traffic |
| `kit.js`, `util.js` | materials (marble, gold, glass), shape helpers, procedural textures, springs |
| `stone.js` | world-space marble mapping, mineral veining and surface polish |
| `post.js` | bloom, light shafts and the final grade |
| `main.js` | mood choice, lights, camera moves, quality tiers, the render loop |

After editing, rebuild the bundle (needs Node 18 or newer):

```
cd source
npm install
npm run build:world
```

Run `python3 source/build.py` from the repository root after changing the bundle, styles or artwork. This refreshes all content hashes and generated HTML.
