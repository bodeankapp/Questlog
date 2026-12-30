# Worlds: contract (stable)
One file `hero3d/worlds/<id>.js` per background. It exports three things. **Example: dusk.js.** Helpers: `_kit.js` (read it first; it re-exports kit.js plus tube, poly). Nothing else to register: `node build.mjs` collects all files in this folder, except names that start with `_`.

```js
import {...} from './_kit.js';
export const look={...};            // light of the world, used for the picture AND for the live hero
export function near(){...}         // live bits around the feet -> {root,tick}. Keep it light. May be missing
export function build(){...}        // the whole scenery and sky, only for the picture -> {root}
```

**Space.** Hero 3.2 units tall, feet at (0,0,0), faces +z. +x is screen right. Companion stands at (1.04,0,.41). Both turn on the spot like a turntable (circle of radius 1.5); the camera and the world never move.
**Camera** (light.js): at (0,1.95,8), looks straight ahead. The horizon is at y 1.95 (his chest). Picture: x -5..5, y -1.2..4.7 at the hero's depth. Things further away: `at(px,py,z)` gives the 3D place for a spot in the picture, `k(z)` how much bigger it must be to look 1:1. The Home card shows x +-3.3, y -.27..4.3; the Hero page x +-2.3, y -1..3.9, where gear tiles cover |x|>1.4 between y .4 and 2.9. So landmarks: |x| under 2.6, best beside his head, y 1.3 to 3.4. Calm and dark above y 3.5 (white text).
**Ground**: must be y=0 within 1.7 of the feet (use `free0(x,z)`), front edge at least to z 5, and run on to the haze without an edge. The picture already contains the ground under him; his shadow is drawn live.

**look** (all optional, defaults in light.js):
- `key,fill,rim,rim2`: `[colour, strength, [x,y,z] where it comes from]`. key = the brightest thing in the scene, it throws the shadow (usually behind: z negative, height about 35 to 50 degrees). fill = from the front (z positive), strength about 1.8 to 2.6, or he gets too dark. rim, rim2 = behind left and right, 1 to 3.5.
- `sky,ground,hemi`: light from above, bounce of the ground, strength. `exp` exposure. `amb`, `edge`: colour of the darkest shadow and of facets turning away (dark colours, near the haze colour).
- `shade:[colour,alpha]` shadow on the ground, `pool` 0..1 dark spot under the boots.
- `reflect` 0..0.5: he is mirrored in wet or polished ground (off = leave out).
- `haze:[colour,near,far]` distance haze for lit pieces (distance from the camera; hero at 8, so near at least 9). Colour = your sky at the horizon.
- picture only: `bloom` 1, `top` .42 darker top, `low` .35 darker bottom, `reach` 15 half size of the shadow area.

**near()**: use `kind:'matte'` for everything here (W() and wmatte are for the picture only) and put it together with `live([still meshes],motes(...),motes(...))`; motes give their own kind 'glow'. Grass or pebbles at radius .85 to 1.3 that slightly cover the boots, same colours as the ground in the picture. No hard things higher than .06 inside radius 1.5. No grass on floors: use pebbles, embers, dust, petals. Under 2500 triangles.
**build()**: `W(geo,colour,{at,rot,scale,seed})` = lit like the hero; `metal`; `glow` = shines (gets bloom); `flat(geo,light,shade,{L,base})` = hand-painted light, no haze: use it for everything beyond z -25 (ridge, cloud, far castles). `sky`, `stars`, `disc`, `halo`, `mist`, `beam`, `ridge`, `cloud`, `terrain`, `paving`, `water` (real reflections; one height per world), `boulder`, `tuft`, `meadow`, `bush`, `fern`, `vine`, `pine`, `branches`+`leaves`, `crystal`, `pillar`, `arch`, `wall`, `stairs`, `slab`, `flame`, `lamp` (at most 6 point lights), `spot` (light lying on the ground). Up to about 150k triangles is fine.

**Preview** (one at a time, 2 cores): `node dev/world.mjs <id> --quick` writes ../bg/w-<id>.webp and dev/out/w-<id>.png (Home and Hero with the real viewer). Without --quick for the final picture (aim 60 to 120 KB). `--look id id id` = only the preview; `--az .8`, `--gear mythic`, `--pet none`. Do not run build.mjs and do not touch viewer3d.js: the engine owner does that. Commit only your own files: worlds/<id>.js and bg/w-<id>.webp.

**Set worlds** (`set-<boss>.js`, helpers `_S.js`): one big shape behind the hero that suits his set and its aura (the ninja brings his own moon, so no moon there), the set's own weapon somewhere left or right (`_trace.js`; place = `tr` in BGS, app-collect.js, where it glows when the set is worn at home). The Hero page shows its own version, `w-set-<boss>-h.webp` (made along with the normal one, `build(true)`): the weapon then stands at x -0.98, in the free strip between gear tiles and hero (`stand()` in `_trace.js`; glow place = `hv` in BGS), and nothing wide on its left side. No writing in the picture. Preview wears the set; `--as none` for plain gear.

**Judge**: where does the picture end and the live part begin? If you can tell, fix look (fill, sky, ground colours) or the ground colours. Hero brightest and clearest thing, no bright busy stuff right behind head and torso, one light direction, haze between the layers.
Engine owner's worlds: dusk, moonlake, terrace, ember.
