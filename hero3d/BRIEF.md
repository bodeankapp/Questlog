# Low-poly hero: brief for every part maker

**Goal.** The app's 3D hero (Life Questlog, a habit-tracker RPG) gets a new art style: chunky low-poly with visible facets, hand-painted earthy colours (moss, leather brown, slate, bone, rust-orange accents), heavy proportions, layered worn gear, straps, buckles, pouches, torn cloth edges, a strong readable silhouette and warm rim light. Style reference: /mnt/user-data/uploads/304577bd-image.jpg (an ad for another game). Use it for the STYLE only: original designs, never a copy of that archer or its outfit, no logos. The owner compares every result with that picture and is quick to say when it looks too plain, thin or blocky.
The quality bar and the look to match: hero3d/dev/out/base2.png (the hero without any gear).
Every item the player equips must visibly change on the hero, and be recognisable as its kind at phone size (hero about 250-350 px tall).

**Read first:** hero3d/kit.js (the whole style kit), hero3d/body.js (MEASURES at the top: joints, sizes, pose; `body()` shows how to use the kit and is the example to follow), hero3d/index.js (`character()` shows how parts are attached and hidden).

**Contract for a part file** `parts/<slot>.js`: `export const KINDS=[...]` and `export function build({kind,r,name,seed,colors,eq,tier})` returning `{add:{joint:[mesh or group,...]}, hide:[body pieces], tick?(t), pose?(J)}`.
- `r` = rarity 0 common, 1 uncommon, 2 rare, 3 ultra, 4 legendary, 5 mythic. Colours from `RARITY[r]` and `C`. Higher rarity = clearly fancier SHAPE too (extra plates, trims, crests, gems, glow), not only another colour. Mythic: obsidian with embers or flames (animate through `tick`; objects with `userData.live=true` are not merged and may move).
- `kind` comes from GEARICON.kind(item) in gearicons.js (RULES there). An unknown kind falls back to a sensible default, never null.
- `seed` gives each named item small variations (`rng(seed)`): plume side, patch, buckle, trim colour. Same seed = same look.
- `eq` holds the other equipped slots ({kind,r,seed} or null). `colors.accent` is the player's own accent colour: one small detail at most.
- Sizes are in MEASURES. Pieces sit 0.015 to 0.04 outside the body: no z-fighting, no cloth or skin poking through in the resting pose or the idle movement (up to 0.13 rad).
- `hide` the body pieces your part replaces: face hair torso upper fore hand pelvis thigh shin foot scarf beltbase skirt. NOTE the starter outfit is bulky: usually hide it and build your own layer around the MEASURES sizes. If you hide torso, also cover the neck base; if you hide `foot` (whole boots), draw the whole boot.
  Who hides what: chest hides torso, upper, and (when it has its own) skirt, scarf, fore. legs hides thigh, shin, pelvis. boots hides foot. helm hides hair and/or face. Nobody else hides these. beltbase stays unless chest brings its own belt.
- Budget: about 1000 triangles per slot (weapon 700, companion 1300). Materials: matte, metal, glow, haze. No textures, no files, no new dependencies.
- The kit is shared: do not edit kit.js, body.js, index.js or other people's part files unless your task says so. Helpers go in your own file.

**Preview:** `cd /home/claude/questlog/hero3d && node dev/shot.mjs dev/out/<yourname>-x.png '<json list>' [w h] [cols]` (comment at the top of dev/shot.mjs: az, zoom, ty, label; pass '@file.json' for long lists). About 2 seconds. Look at your renders with the Read tool from front, three-quarter (az 0.6), side (1.57) and back (3.14), plus close-ups. Improve until a professional game artist would ship it: at least two real improvement passes. Judge silhouette first, then proportion, then colour.

**Working rules:** 2 cores, about a dozen agents share them: one render at a time, no loops, no long test runs. Don't commit, don't push, don't bump versions. Only touch your own files; other part files change while you work. Report in at most 6 lines, with the path of one final contact sheet.
