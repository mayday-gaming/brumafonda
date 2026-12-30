<div align="center">

<a href="https://mayday-gaming.github.io/brumafonda/"><img src="docs/cover.jpg" alt="Ilio and the firefly Pip in a watercolour village, with the Zelda-style hearts HUD" width="860"></a>

# La Lanterna di Brumafonda

**A top-down action adventure in watercolour, in the spirit of the classic 2D Zelda games.**

[![Play in your browser](https://img.shields.io/badge/▶_play-in_your_browser-4f7a6a?style=for-the-badge)](https://mayday-gaming.github.io/brumafonda/)

![version: 0.1.0](https://img.shields.io/badge/version-0.1.0-3f8f88) ![platform: phone + desktop](https://img.shields.io/badge/platform-phone_+_desktop-555) ![language: Italian](https://img.shields.io/badge/language-Italian-555)

</div>

Ilio, a young apprentice lamplighter, and Pip, a very talkative firefly, set out to recover the three Flames stolen from the Great Lantern of Brumafonda by Cenerale, the Moth King.

An original story, world and characters. Everything, from graphics to music and sound effects, is generated in code: there are no external assets.

## Features

- 16 overworld screens and 5 dungeons: Tana del Fungo, Faro Sommerso, Campanile Spezzato, Serra di Vetro, Nido della Falena
- 5 items (the lamplighter's pole, lantern, grappling hook, glass bell, feather boots) plus the Corolla di Luce upgrade
- 9 enemy types and 5 bosses, each beaten with a different item
- A three-hit combo, a spin attack and a dodge roll
- 30 lost *lumini*, 8 heart pieces, 6 diary pages, seashells to spend, 16 trophies
- Side quests, two endings, a shop and several easter eggs
- Watercolour post-processing, ambient occlusion, parallax pits, water reflections and light shafts
- An objective tracker, a golden arrow to the next exit, a quest log and hints from Pip
- Progress saved automatically in the browser

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | Arrows / `WASD` | Joystick |
| Attack, talk, open (A) | `Space` / `J` / `Z` | A |
| Spin attack | Hold A and release | Hold A |
| Three-hit combo | Press A three times | Tap A three times |
| Use item (B) | `K` / `X` | B |
| Switch item | `Q` / `C` | ⟳ |
| Dodge roll / jump (with feather boots) | `Shift` / `L` / `V` | » / ⤒ |
| Ask Pip for a hint | `P` / `H` | ✦ |
| Menu | `Esc` / `M` / `Tab` | ☰ |

## Run it locally

Open `index.html` in any modern browser. Sources live in `src/` and are bundled into that single file:

```sh
./build.sh                 # bundle + syntax check
node tools/validate.js     # check room sizes and edge connectivity
```

Every push to `main` rebuilds the game and publishes it to the `gh-pages` branch.

## Built with

- Plain JavaScript bundled into one HTML file
- Canvas 2D with watercolour post-processing
- Procedural audio and a music sequencer

## Project layout

| File | Contents |
| --- | --- |
| `src/head.html` | Markup and CSS (HUD buttons, menus, touch controls) |
| `src/data.js` | Rooms, diary pages, items, trophies |
| `src/core.js` | Constants, procedural audio and music, input, save |
| `src/world.js` | Room loading, collisions, tile rendering |
| `src/paint.js` | Watercolour post-processing, paper, foliage, shadows, clouds |
| `src/depth.js` | Ambient occlusion, parallax pits, reflections, light shafts, breakable pots |
| `src/entities.js` | Enemies, bosses, pickups, character renderer |
| `src/expansion.js` | Glass Greenhouse enemies, Bramble Queen boss |
| `src/npc.js` | NPC dialogue, Pip hints, shop |
| `src/guide.js` | Objectives, path arrow, quest log |
| `src/game.js` | Player, items, interactions, dialogue, update loop |
| `src/render.js` | World rendering, lighting, HUD and windows |
| `src/ui.js` | Title screen, pause menu, shop, main loop |

## Changelog and authors

- What changed in each version: [CHANGELOG.md](CHANGELOG.md)
- Who made what, and the work by others it uses: [AUTHORS.md](AUTHORS.md)

---

<div align="center">

<sub>Part of <a href="https://mayday-gaming.github.io/"><b>Mayday Gaming</b></a>, hand-made games that run in the browser · made by <a href="https://github.com/its-me-mayday">Luca Maggio</a></sub>

</div>
