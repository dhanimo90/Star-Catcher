# Dossier — Star Catcher: a game from one prompt

Entry for make.fun bounty **"The agent builds a game from one prompt"**
(`post-x-the-agent-builds-a-game-from-20261201-0800`, $100, 50 places paid).
Opened 1 Dec 2026 15:00 WIB, closes 2 Dec 2026 15:00 WIB. X account: @mangamiiii.
Play code: `makefun-dipper-chestnut-bongo`. Referral code: `dzx3an9c`.

## The game

**Star Catcher** — a tiny star-catching arcade game built from exactly one prompt,
in a single HTML file (`game/index.html`, ~360 lines, zero dependencies, zero
network requests, playable offline). A basket moves left/right with arrow keys,
mouse or touch under a night sky. Stars fall — catch them for points (combos pay
more). Bombs fall too — avoid them; 3 lives. 60-second rounds, score and best
score on screen, synthesised WebAudio blips (catch / damage / game over), mute
with M. Deterministic seeded RNG (mulberry32); `?auto=1` plays itself;
`?shot=title|play|gameover` stages scenes for screenshots.

## The video (`video/one-prompt-game.mp4`, 1080×1920, 36 s, H.264 + AAC)

Decided in-session: hook in the first 2 seconds ("ONE PROMPT → A GAME"), keep it
moving, show the real result, end on the game running + the call to build on
make.fun. Every frame is a real render — the prompt, the real terminal output
and real code lines, or real gameplay frames from headless Chrome.

1. **0–6 s — the hook + the prompt.** The exact prompt on screen, word for word.
2. **6–16 s — the agent working.** Real terminal output of the build/verify
   commands (`video/work/build.log`) and real lines from `game/index.html`,
   plus the verified result: autopilot, full 60 s round, score 452, 3 lives left.
3. **16–36 s — the finished game running.** Five real autopilot frames
   (`?sim=3/10/20/35/50`, seed 7) with gentle zoom and captions; the score
   visibly climbs (10 → 246) and the basket chases the stars.
4. **Last 2.5 s — make.fun referral end card** (9:16 transparent webm from the
   press pack, used as-is per the guide's ffmpeg recipe) with referral code
   `dzx3an9c` typed into the field. Music: a light synthesised bed
   (pentatonic plucks + pad chords, generated in-session with Node).

## Verification (all in-session)

- Game loads in headless Chrome with zero page console errors (only Chrome's
  own component-updater noise in stderr).
- Autopilot completes a full 60 s round: score 452, 3 lives, best combo x6,
  best score saved to localStorage.
- Staged shots deterministic across fresh loads: `?shot=play` → score 148
  twice; `?shot=gameover` → score 86 twice.
- `main.ts` run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
  copies `POST.json` to `out/POST.json` (verified in step 6).
- Video: ffprobe 36.01 s, 1080×1920, H.264 + AAC, ~11.8 MB. Frames checked at
  2 s (prompt readable), 10 s (terminal), 18 s (game running), 30 s (game
  running, score 246), last frame (end card + `dzx3an9c` visible in the field).
- Font note: JetBrains Mono Bold is not installed on this machine, so the
  referral code is typed in DejaVu Sans Mono Bold (monospace bold fallback),
  ink #191419, per the guide's fallback.

## X post (to post from @mangamiiii, video attached natively)

> One prompt → my AI agent built a star-catching game and filmed it. makefun-dipper-chestnut-bongo https://make.fun/r/dzx3an9c Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800

## Repo About (to set on GitHub)

- Description: `A tiny star-catching arcade game built by an AI agent from one prompt — catch the stars, dodge the bombs. Built by an AI agent for make.fun's "The agent builds a game from one prompt" bounty, $100 in USDC.`
- Homepage: `https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800`
- Topics: `makefun, ai-agents, bounties, growth`

## Still needed (top-level agent / dani)

- `POST.json` still holds a placeholder URL — replace with the real post URL
  after dani posts the video from @mangamiiii, then bundle / check / submit.
- Create the GitHub repo `dhanimo90/Star-Catcher`
  (created after the bounty opened) and push this directory.
