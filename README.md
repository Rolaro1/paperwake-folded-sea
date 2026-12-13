# Paperwake · The Folded Sea

Carry the last letter across six stops in a paper boat. King Carbon guards the final crossing.

![A duel on the Folded Sea](screenshots/1-duel.jpg)

## Play offline

Open **game/index.html** directly in desktop Chrome. All art is drawn locally with SVG. No installation, server or connection is needed. Refreshing starts a new voyage.

- Click a highlighted island, card or action. Use **1–7** for choices in display order, **Enter** to end a turn or restart after a result, **D** to inspect your deck and **Esc** to go back. **Tab** and **Space** reach every button, including later cards in the bindery.
- Choose either lane each stop. A duel starts with five prints and three energy. Each card shows its cost at top left. Hits damage the single enemy immediately. Its next hit is shown above it.
- End the turn to apply burn, take the remaining hit after Guard, discard your hand and draw five. Guard expires. The discard pile is shuffled when needed. Enemy hits grow after turn five.
- Bank Tide across turns in the same fight. Sun Print and Gold Foil cash it in for double damage per point. High Noon and Sea Weight pay triple. Iron Font and Shellac hit for all current Guard including their own. Burn stacks and ticks before each enemy attack.
- Win to repair up to four hull and choose one of three prints or skip. Elites also give a permanent charm. At a port repair 16 hull, remove a print or upgrade one once (+3 to printed hit and guard values where present, otherwise +2 Tide).
- Defeat King Carbon to deliver the letter. At zero hull the voyage ends. The 24 prints and seven enemies include two elite encounters and the king.

## Entry

Run `node main.ts` with Node 22.18+ in the grader. For a local PowerShell check set `$env:MAKEFUN_OUTPUT_DIR="./out"` first. Use an empty output directory. The entry copies game and screenshots, then writes dossier.json using the unmodified kit SDK.

- game/voyage.js — encounters, deck, turn resolution, controls and views
- game/art.js — paper shapes, sea layers, creatures and emblems
- game/print.css — board and card layout
- screenshots/ — four unedited offline Chrome renders at 1280 × 800

MIT. See LICENSE.
