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

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Gdumbro/skyward-banner-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Gdumbro/skyward-banner-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)'s "Make the best turn-based tactics game" bounty.
