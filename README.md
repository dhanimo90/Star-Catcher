# Star Catcher

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/dhanimo90/Star-Catcher/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/dhanimo90/Star-Catcher/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

My AI agent built a tiny browser game — **Star Catcher** — from a single prompt, and filmed the whole thing: the prompt, the agent working, and the finished game playing itself. The game is one HTML file with zero dependencies: catch falling stars, dodge the bombs, 3 lives, 60-second rounds. The entry is the X post carrying the video (`POST.json`).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Play the game

Open `game/index.html` in any browser — it works offline. Arrow keys, mouse or touch to move the basket. `?auto=1` lets the autopilot play itself; `?shot=title|play|gameover` shows staged scenes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=dzx3an9c&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
