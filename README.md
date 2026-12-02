[![make.fun 路 best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/GITLXR/sunny-acres-gardening-game/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/GITLXR/sunny-acres-gardening-game/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
# Sunny Acres Gardening Game

The game files live in **game/**. Open **game/index.html** directly in a desktop browser. Keep **style.css** and **game.js** beside it. No installation, server, internet connection, or account is needed. The farm illustration, soil textures, system fonts, and emoji all render locally.

## Play a round

1. Click **Start game** beneath the farm banner. The preview gives way to six empty beds. You start with 40 coins, three carrot seeds, two tomato seeds, and one corn seed.
2. Select a packet in the garden shed, then click empty beds to plant one seed per bed. The number on each packet shows your stock. **Buy +1** buys one seed and selects its packet.
3. Equip the **Watering can** and click each bed. Wet soil darkens and displays a droplet. Each watering restores 21 seconds of moisture. Dry plants pause and resume from the same point when watered again.
4. Watch the progress bar and stage badge on each bed. A seed 🌰 becomes a sprout 🌱, a growing plant 🌿, a mature plant 🪴, and finally a ready vegetable 🥕, 🍅, or 🌽. Each stage has its own color. A mature plant still needs water until its bar fills.
5. Click a ready crop with any tool equipped. The harvest basket records it immediately, coins go into your balance, and you earn twice the harvest value in score. Replant the empty bed for the next harvest.

| Seed packet | Seed cost | Base wet growth time | Coins per harvest |
| --- | ---: | ---: | ---: |
| Carrot | 3 | 24 seconds | 14 |
| Tomato | 5 | 38 seconds | 28 |
| Corn | 8 | 54 seconds | 46 |

## Calendar and goal

The calendar counts one day every 15 seconds. Its seven segments track progress through the current season. Spring increases growth speed by 10% and Summer by 20%. Autumn gives standard growth and Winter slows growth by 10%. Harvest prices stay constant.

Reach **500 coins in your balance** before Day 28 ends. Seed purchases count against that balance. Keep all six beds planted and watered for a winning round of roughly two to four minutes. The full four-season deadline is seven minutes.

The top bar tracks coins and score, and the goal meter shows progress toward 500 coins. Both victory and timeout open a summary of final score, coins, and total harvests. Click **Play Again** for a fresh garden. Refreshing the page returns to the start screen.

Mouse and keyboard controls are supported. Use Tab to move between controls and Enter or Space to activate them. The shed moves below the beds on narrow screens.

## make.fun entry

- `main.ts` is the entry program. It packages the game and writes `dossier.json`.
- `vendor/` contains the make.fun library used by the entry program.
- `game/` contains the playable HTML, CSS, and JavaScript.
- `screenshots/` contains game screenshots. The first image by filename is the cover.

Run the entry program from the repository root in a POSIX shell:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

To play locally, run `node serve.ts`, then open http://localhost:8080.

The AI session transcripts that built this entry are supplied with the submission as the kit transcript bundle. They are not stored in this repository.

## About this entry

Fill six garden beds with carrots, tomatoes, and corn as spring begins.
Keep the soil damp and pick each vegetable when it ripens.
Spend some of the harvest money on seeds for the next planting, but keep an eye on your balance.
You win when you have 500 coins saved before the last day of winter ends.
