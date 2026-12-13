# Skyward Banner — Tactics of the Floating Isles

An original turn-based tactics game for the browser. Command four
sky-knights — Kael the Sky Knight, Lyra the Wind Archer, Mira the
Storm Mage and Sana the Dawn Cleric — across three floating isles.
Use terrain (cloudpine forest, windrise hills, banner forts, skyfall
chasms), signature specials, counterattacks, double-strikes and
level-ups to rout the shade beasts and bring down the Umbral Wyrm.

## Play

Open `game/index.html` in a desktop browser. No build step, no
network, no external assets — every sprite is drawn with canvas
paths and every sound is synthesized with WebAudio.

- Mouse: click a hero, click a blue tile to move, then Attack /
  Special / Wait. Hover a foe to see the combat forecast.
- Keyboard: arrows + Enter, Tab next hero, E end turn, Esc cancel,
  M mute.
- Three stages, three difficulties, score, battle log, synthesized
  music and SFX.

## Entry program

`node main.ts` (Node 22+) copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via
`vendor/makefun-game.ts`.

## License

MIT — see `LICENSE`.
