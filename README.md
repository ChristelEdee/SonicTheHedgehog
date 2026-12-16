# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [x] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [x] Place any assets in `assets/` and add them to `src/assets.js`.
- [x] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [x] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [x] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [x] Push the `slice` tag before class on December 8.
- [x] Amend your contract and add the Playtest section by December 11.
- [x] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [x] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

# Proposal - Sonic The Hedgehog

## ✒️ Pitch

_Sonic The Hedgehog_ is a classic single-player 2D platformer created in 1991. For this project, the player controls Sonic with "a" and "d" to move and "Space" to jump, travelling through a simplied version of the infamous _Green Hill Zone_ level. Sonic collects rings, jumps across platforms, avoids spikes, and defeats robot enemies by jumping onto them. Rings protect Sonic from damage, but getting hit without any rings costs a life. At the end of the level, the player faces Eggman, the hedgehog's ultimate nemesis, in a flying machine and wins by bouncing onto it six times while avoiding his swinging wrecking ball. 

Since this is a _simplified_ version, there will no implementation of loops and it will only contain two types of ennemies. Probably won't implement Sonic's spin dash either.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract#c=nVhNj9tGEv0rBV6cYLmSvYc9zM2eNexZrBMjNhBg1zmUmkWyR80uoqspmgny34PqJiVqZuTV-CZQZH29V1Wv-4_iQEEs--LmVVlEGx0VN8W7QOThvXVOirLoqNtRkOLmf8VtG6xEcsVvZRF41Gd_FDZSV9wUjXRFWXjs1EJRFjx6CsXN31-VRc_WRyluXpbF2FLQFySYrUSMJNuiLCr29GtLvrgpPrcEKY4SrJcYBhMteymhwY56h1MJPQ5C-QHwgUIJ6Cs4WBM5TJCtwshhryaMGyrrG6ADhQliQC9WLYL1EFuCymITsNsUZdFjiBZdcVP87OnsVYHOiljf6GtCri5uio5ioflMxU3x2rlkrHG8Q7eEMHsw7GNAE-GHv_0D6GsMCOxJILYY4Q6wqqgCdOyb9PqI04-AgebYqVI73ZTS3UAqzzGy5GNHcVS8Yktd-hCdMKAxQ8BIEFm_TiGtk422I4nY9Rktw1XC7c_yCKj18n2A3q1w-6SPNvfyGOQ1ukBfe4eaJx-oIx9LuB-63vqmhGB9IyVU2GFDGeqWR02ropowwtum6dA_BNBNp-Kzk1SY2QtVF2D8MK2jAjGpD6yAcYQhuZ5Bkcyn2Cq1Jh7AE1Ua097zCLbWZy8OBF5fA6WtYgyf2FuTibujmgNt4CooGhufAcV5rZXLu4DetNBTAC3ZEAg6Ck3ilvIDrS9htLEFw11nowB7wAiOUCK8egmVrWsK5CNUOMl5rd8k45RLPAhVJeyGCB1LPJrLfE6IODU5Eu0vgHAHQj0qdbUrnJI3ouwlh_rqn3My6s9XSxop9i-FJvKlAPaG4A5GFNBC5H_Z0wY-TMeQRtIqYEWa64jTNE3QcSDtS_9EznAXBXZKCA1erkTO-vaZTUQ-2mhJtuSps4_m41tP3QQtCnzgyLuhSWW4DbjrtBlk2BmHIst8kVZL33OeF9o-tsPlZzV3FbToK6dUVuBs17vUhKsK7KjFg-UhPMSeYwtzoEBfrcQMfmzJhuy8Ai2LdlE19M4aBfYC9Gm4jazDylcYqqPlu6eGIfzwVAV-nFNGD7lUqRy5GMfmVR6mpgxg2DmrGxAcN9bodtGBkaoxP6FoNvATn-KX6wZonPrv7lotxW1LZp83We14hD7jyrmPauvRzWwu5_VWDz6PLq1ITlyZgvDvT_9iAzvHZp-Bj1NPFdWyYLRbk197praOwNlD6lvlZd5tsqk28QEJLseaySDc0TE0AQ6wULRFnZG8Du_yaH5j1Y5RR1qDdza-H3bKK_WlcHGixrouKdW77AbBW0OAHQ8-AtdQsRmU5qkdoOaQvj6GeSzhtXDPk_UE-S-6uVZtdqLAy__f_WlVbO6lTMXn3T2ZKFs1-Wib3rJzZKKWIC1L5XkglJnoRhOmsIHPuNd35p4XgzFSUHY421kdt35Qpae1CWRUWeHO0bKAAwnFM4uZSbtgqXYTNAF9VN-HwXn91Dobpw28htbGNIJ5iHOAhiVmxzWdc2mVixp3LKe0sqRLjMqxU7XYQ-9Zp9QS-MURkzewQZ8an8wSUZIVpP5y1ToVUBxUOroJxpa8_t1oBdohxA28p9RasQ1EIGTYV6ICQAPIhpOVvOb19wSVFex7wrCBXx8azDvK8xyOozqWkOTpd9Mv6yLYsch1zMvrZpZTC_McHcjJ9g2LvA7k8RH7Zjeq3ATQBJZMEtS3c1oIMlrfKJJjIJNYuEPnNvCZPBzQ2WrRe0oWWZRda7tZlkTqeg4Ypof8Oqpf_e6cSnNgEfckC-lTU2tRaPaxqJWkvNexQcUkoKxS2l1g0-wivboShC0lPZj4UHFymoBeXB75pAzynMZsxjwL_PNAUu0knxDEVolMCdUsSHWt3Q-BBCRxO9nOQkt7JC84XXqpkDZexybD7hm7y9nd9nZZpJt72a64M_9-NNjOWZT70qF2EXtdzrHm0CkJI_eiYlRYeTKic1Iu3SvLdDpDuQ7cQYu_Y6hk1jmp8nIUFKkWC-UwRjT7h0uNQtATyUkfKA_WG42SvOAwezq9meXut0-MOV8ljn8RoWEdJDw0bc5vG7N32Upv9yctuIG3J5bN-o4HVy0g57xa22VK5mPgMsWuA75h_L5T30eH0-XT3lFtqbiMScUQJH6o9MjwaFLz9IH_5MGv_M_dwT15gXeq-34-UDgHa357hdBDi6d2jsE2DYXlvuAbUnSOeZeYk4736cZBDxezUXvq6dS5k543XkQQyl16vJPIJ8nBR-sybq1uAn_tKcLgs-9WKBysIdneYkfh8dTW_Ez6C2p2jkeZD6cLD9MEUXy0A3HKLWP9ghkPqtAtzf2lyi016Wk2pWXxSCc-6TMBtuCjptaWLgCUNqj1cLqrgv-ypzILlCe8vJDj7YLMC3g-kepuyxck5YwajYvK7rCf86_tV0X5Krx6HL6zifRq6-ku-hgoy9we6kD0O8nqtmSeD-WxahmW5c4MNOQgG_iYKZ0PBaP-oYpFhu6BDMu4zH5yR3FsVRtmIQp7ol79X55w665Hny_tAP2koWQ9NKKPyw5DEwd0bjrmdlqn61u8scWYrlS6QaxJ4t_hpEHAJ1qEo9bgS_FLSktvA_p8JFrpuZzyqqk1ClFOX9uR94N97rm-rpOEP0dVBf2yzNKdU49h77TmR7Gw7Kw-cDWYdLLViyxOSylbzWjPoDkUvR2phpCKcUk5PXFhpjM5G8yj9AKya42e9i_ocUOHuir6GB0taRzDW0KzZq9HDj1s4ayaAWuVKWsxvN7ZqwJkL4AQrZ8e1eC69SZ9eCZuegKMqmheL1cnT4uXVRMumiQv8ZzNvDG0CaQPVi8R5qpoM9pKL7zD4H0ivH5wVCeLW3nYorqM5naUqANQjfcODbXsKgp6FonoG0eXkFypCY3iGNhPvLaTbpnFNu03a_zbn38B) · Fingerprint `bc18a2`

**Team**: Christel · **Total**: 100 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | The title, instructions, gameplay, pause, game over, and victory states work, including every transition in the diagram. | One transition is missing. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | The instructions explain movement, jumping, rings, damage, and how to defeat Eggman. | Only the controls are explained. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/enemies/` | Enemy has Motobug and Crabmeat subclasses that share position, animation, and damage handling but implement different behaviours. | Both enemies exist, but their shared code is duplicated. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Rings and damage | 10 | Christel | `src/entities/Sonic.js, src/objects/Ring.js` | Collecting rings increases the counter. Taking damage scatters a limited number of recoverable rings, resets the counter, and briefly grants invulnerability. A hit without rings costs a life. | Collecting and losing rings work, but scattered rings cannot be recovered. |
| Feature | Eggman boss | 10 | Christel | `src/enemies/Eggman.js, src/levels/BossArena.js` | Eggman moves across the arena with a swinging wrecking ball. Ten valid jumping hits defeat him, with temporary invulnerability between hits. | Eggman takes damage and can be defeated, but the wrecking ball does not work. |
| Technique | Collision | 10 |  | `lib/Collision.js/, src/level/, src/entities/Sonic.js` | Sonic lands on platforms, stops at solid walls, collects rings, takes damage from hazards, and defeats enemies with jumping attacks. | Terrain collision works, but some enemy or hazard collisions are missing. |
| Technique | Goal structure | 5 |  | `src/states/PlayState.js` | The player completes one level by defeating Eggman. Losing all lives opens Game Over. | Losing works, but defeating Eggman does not trigger victory. |
| Technique | Camera / scrolling | 5 |  | `src/services/Camera.js` | The camera follows Sonic through the level, stays within level boundaries, and locks at the boss arena. | The camera follows Sonic but does not lock at the boss. |
| Technique | Pause | 5 |  | `src/states/PauseState.js` | Pressing p freezes movement, enemies, the boss, and gameplay timers. Player has a way to resume. | Sonic freezes, but other objects keep moving. |
| Technique | Juice | 10 |  | `src/effects/` | Ring collection sparkles, defeated enemies produce an explosion effect, and Sonic flashes during temporary invulnerability. | Only one effect works. |
| Technique | Sprites | 5 |  | `src/assets/, Animation.js` | Sonic, enemies, rings, terrain, and Eggman use sprites. Sonic has idle, running, and jumping animations. | Some objects still use placeholder rectangles. |

## 🤖 State Diagram

Use **W/S** to select an option and **Enter** to confirm on the title and pause menus. Press **P** during gameplay to pause or resume. Restart is disabled in the boss arena.

```mermaid
stateDiagram-v2
    state "Game Over" as GameOver
    state "Level Results" as LevelResults
    state "Boss Arena" as Boss

    [*] --> Title
    Title --> Instructions: Select Instructions
    Title --> Play: Select Start
    Instructions --> Title: Esc
    Play --> Play: Lose a life, lives remain
    Play --> GameOver: Lose final life
    Play --> Pause: P
    Boss --> Pause: P
    Pause --> Play: Resume Green Hill or Restart
    Pause --> Boss: Resume boss arena
    Pause --> Title: Quit
    GameOver --> Title: Enter
    Play --> LevelResults: Sign settles and Sonic exits the screen
    LevelResults --> Boss: Enter
    Boss --> Boss: Lose a life, lives remain
    Boss --> GameOver: Lose final life
    Boss --> Victory: Defeat Eggman and finish celebrating
    Victory --> Title: Enter
```

## 🗺️ Types Table

| Thing with types | Base class | Subclasses | What the base class shares |
| ---------------- | ---------- | ---------- | -------------------------- |
| Regular enemy | `Enemy` | `Motobug`, `Crabmeat` | Position, velocity, sprite animation, collision bounds, damage handling, and defeat effects |
| Terrain | — | — | Solid blocks, platforms, and spikes are distinguished by tile data |
| Eggman | — | — | Aseparate boss class handles movement, health, the wrecking ball, and temporary invulnerability | 

`Motobug` patrols a section of ground, `Crabmeat` does the same + periodically fires projectiles.

## 🧵 Wireframes

(Screenshots taken from BeardBear's playthrough of the 1991 game.

Link: https://www.youtube.com/watch?v=FbfZ6iDPQVc&t=170s)

![Title screen](./docs/wireframes/title_screen.png)

The title screen will be very similar to the one in the OG game. Additionally, there will be two menu options right below the game title : Start and Instructions. `w` and `s` will change the selected option, and `Enter` will confirm it.

![Gameplay](./docs/wireframes/play.png)

Just like in the original game, the score, timer, and ring counter appear in the upper-left corner. The remaining lives will be on the bottom-left corner. Sonic moves through grassy platforms, rings, enemies, and spikes, with the camera following him horizontally.

![Boss](./docs/wireframes/boss_arena.png)

Sonic stands on a flat platform with room to dodge and jump. Eggman flies above the platform with a swinging wrecking ball underneath his machine. The arena fits on one screen, and the camera stays fixed during the fight.

## 🎨 Assets

### 🖼️ Images

The appropriate free sprite sheets provided by this EXTREMELY convenient site: https://www.spriters-resource.com/sega_genesis/sonicth1/

### ✏️ Fonts

- [Joystix](https://www.dafont.com/joystix.font) by Typodermic Fonts for all the text.

### 🔊 Sounds

- Sound effects for jumping, collecting rings, taking damage, etc. will be taken from Yawackhary's Sonic The Hedgehog 1 SFX folder -> https://sounds.spriters-resource.com/sega_genesis/sonicth1/asset/393819/
  
- Background music for the title screen, level, etc. will be downloaded straight from Youtube.

  *Title Screen Theme*: https://youtu.be/NR9v2nRVtd0?si=bsIO6J9cDy8MB2Tr

  *Instructions Screen Song*: https://youtu.be/OPDqj-qz58E?si=0rXXbNLU8nHs7ZPc
  
  *Green Hill Zone Theme*: https://youtu.be/G-i8HYi1QH0?si=fgvRnuNHGy32qyrN

  *Invincibility Music*: https://youtu.be/u_qL-bOh4oM?si=c6syhXsFGhYDIjsu

  *Eggman Theme*: https://youtu.be/AMlM0-E5CjA?si=3fcrdBeyayLV578Z

  *Zone Cleared Jingle*: https://youtu.be/EzZuBbpzwoc?si=mtIl8uo6FdGsJg7v

  *Victory Theme (End of Game)*: https://youtu.be/vNmdp83I6ic?si=02hroaHIJgmV0uyX
 
  *Game Over Theme*: https://youtu.be/l_Uo0VJihCU?si=s6dgx4lohrbX0Pyd

## 📦 Code Packages

No additional packages are planned at this stage. Any packages used beyond the provided course library will be listed here.

---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on **2026-12-16**. Our itch.io page is https://christeledee.itch.io/green-hills.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

- That the game is well advanced and easily understandable!

- Sonic's acceleration/deceleration feels too slow, which makes him hard to control when platforming or after getting hurt.

What we're changing because of it:

- Sonic's acceleration/deceleration values, which I already changed once my sister playtested when I got home. It feels way better now!
