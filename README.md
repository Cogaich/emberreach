# EMBERREACH v2

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![Rank](https://make.fun/badge/best-open-world-game-20261224-0000/Cogaich/emberreach/rank.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![Reward](https://make.fun/badge/best-open-world-game-20261224-0000/Cogaich/emberreach/reward.svg)](https://make.fun/c/best-open-world-game-20261224-0000)

The last packet boat is already under sail. Cross the Gloaming Reach, put six parcels into their recipients’ hands, and light the three lighthouse lenses before the eight-minute dusk ends.

![The last packet boat approaching Wickhaven at dusk](screenshots/01-last-packet.jpg)

## Play

Open **game/index.html** directly in desktop Chrome. All game resources ship locally. WASD moves relative to the camera. Click the world and move the mouse to look around. Shift sprints on land. Press E at a shoreline to moor, beside a recipient to deliver, or at a lighthouse to kindle its beam. Return to the mooring and press E to board again.

M opens the chart. Select a port to pin its next stop. P pauses and U mutes the surf and interaction sounds. The map and pause menu both hold the dusk clock. Each delivery earns 250 points, each beacon earns 500, and a completed route earns five more points per whole second left.

[Explore make.fun](https://make.fun/?ref=d9dj2dyr)

## Entry

Run `MAKEFUN_OUTPUT_DIR=/tmp/emberreach-output node main.ts` with Node 22.18 or newer. The entrypoint copies the playable game and four browser captures and writes the kit dossier. Original geometry, shaders, cartography, effects, and gameplay were built for this entry. The vendored three.js runtime carries its MIT license in game/vendor/LICENSE.

The tideback circles off Wickhaven. Sailing in its current gives the packet boat a burst of speed. Watch the mode label on the survey map when it passes.
