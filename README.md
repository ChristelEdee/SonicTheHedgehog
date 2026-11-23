# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [ ] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [ ] Place any assets in `assets/` and add them to `src/assets.js`.
- [ ] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [ ] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [ ] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [ ] Push the `slice` tag before class on December 8.
- [ ] Amend your contract and add the Playtest section by December 11.
- [ ] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [ ] Good luck, you got this!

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

[Open in the contract builder](https://game.singh.gg/docs/project/contract#c=nZdNb9xGDIb_CjFndZ1c95a4QT_QIkEToIciB65ESeOdD4GkdrMJ8t8LaiR7Pxy08s1eSRzOw5fvcL65A7H4nNz2deXUayC3db8wUYJffQjiKhcp7ojFbf9x9z17UQruc-UOvqHsts5VjvPRHn9zXim6reskusoljFSe52MidtufXlduyD6puO2ryh17YntBuL4TRSW5c5VrcqK_e0pu6z71BFNKFfgkymOtPiepoMNIQ8BTBQOOQuUHyAfiCjA1cPC1Zj5BiQrHzHsLUYex8akDOhCfQBmTeIsIPoH2BI3HjjFuXOUGZPUY3Na9T3TxqkD0Ij519pr6SKIYh7LPOjfzjoVCa399rx6h-CQvg_Lb2d4_2k-bB7kFdU4I6MsQ0CeI-UCRklbwMMbBp64C9qmTChqM2FHB1ecjaIaGWkKFd10XMV1DCKcJUZ2Tcg4CyLSsQs1aFJ3XFSgu92r12DGmuoeBGCzlkQkicUcN-KQZIvpUwdFrD3WO0atAToAKgVAUXr-CxrctMSWFBk9yude3U3AqWxyFmgp2o0LMoo_h7NEsmmAhj0T79XroV-qBknr1JHeUKPqbdnmXKJ6gR4E_s-bd2E3FvWfcRaurjLs6oAgJaG__97aLIRdhmxJ8xOXPZhYI9JiaYE1jDHwcwqSnM4A76vHg88jXGLP2MCcK9MWLFo7ak-eyeAMGyFqqGYfga9T1UtLT8GIpWdvc91Tvi0W0IR9hKIRyKW7rE4a56tXsG-2Ypi6bKE1EJ-YIv3_8OdewC7neF4R6GqihVpbd7k4QM5PhT5CThQ8EwR8mMVmFu5B3GGTTbPQK549zLVglR3pMTSAzLMXu8UCQ8nl6ayHPTfYE-i8zkTOZPIF_9Sz3jzn5evMgFdiXN_51n0OgWk1mkz2ZVzNhkaqZzpiUeAOfcG_vzNKUGlWJDX3w0Ss1kEY7qiC3wFTbeYC7QIvlMQnpRcRSph17asMJOsaktvZhDMk-9cHraQNvoPc62UkedU6wzqJl4ZYuC3W2FwsesjxtqxxEU7lK7tQs8TClbM20JL6-E26KVIwcdlnkv-oze74V6G0WecOU8KZKczw7UwSw5iwFJtrbxW4R5OhTZzs-MtVTtXYYwgY--i9wwOCb5SQyqLKcOb2Ps2ErxSEz8um6DrAjPdpYYt9dIp8TU9yTLOKYmtN2T_Mai49bxhe5QZNJwOhbedZSr3NY6eKBDhTuKlh64hLy9CsETM1kQkNAbTNHqUA0D2KnmGTDeMQQpIK6yE0WkV9AaDlH6PErciOzq08s5NGYJ-ZLRVAV6_218RCzjRK2kLdJccJ07jo0nTuZ55We3izn5AvHpS7jCrAfAp5-PBvZrEhsPj4E0sneCaY6mCcXJgZgbgP4ozStiUN7puLRAnmgJPCLzZrvD8SXnOZvzuBcx30SmrLvOuJlTl2tOVwzXt9jJL7tZuNST4-gzSHkoxRF2o7z2PVluDFGJj08Fa34tHDLY2qQPc3CsmNlUqd9ZpZTbOH2EHt2zQnXQsdCnUdai2fAcY1y7AbxvHQ-ME3ShQFaJvpKcjZQzx1UPaZZOCxXE7CMWTbwGMQrYGedxCRjpKs2KxzmZYp-svZ2lu0epv7eEw22_Ata6WH0ayfNtrVFrwZMO7sXwzEjkAF5HyzdxWIffWXg3Iy12fB0S8iTcZSohdO834Bio3Yzmn392PyfuY1YC5eApefWQpGBV0KxcUrlroI3y6T8vHufaWMx5eKhZeezGYxCIAN7JdnMNGyM9I1dd3lMabqt2QeP9rwseyMdu_zOMhH1IUzBh4A19Tk0xDZUKKYu0P_E9Pn7vw) · Fingerprint `5a312c`

**Team**: Christel · **Total**: 100 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | The title, instructions, gameplay, pause, game over, and victory states work, including every transition in the diagram. | One transition is missing. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | The instructions explain movement, jumping, rings, damage, and how to defeat Eggman. | Only the controls are explained. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/enemies/` | Enemy has Motobug and Crabmeat subclasses that share position, animation, and damage handling but implement different behaviours. | Both enemies exist, but their shared code is duplicated. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Rings and damage | 10 | Christel | `src/entities/Sonic.js, src/objects/Ring.js` | Collecting rings increases the counter. Taking damage scatters a limited number of recoverable rings, resets the counter, and briefly grants invulnerability. A hit without rings costs a life. | Collecting and losing rings work, but scattered rings cannot be recovered. |
| Feature | Eggman boss | 10 | Christel | `src/enemies/Eggman.js, src/levels/BossArena.js` | Eggman moves across the arena with a swinging wrecking ball. Six valid jumping hits defeat him, with temporary invulnerability between hits. | Eggman takes damage and can be defeated, but the wrecking ball does not work. |
| Technique | Collision | 10 |  | `lib/Collision, src/entities/Sonic.js, src/levels` | Sonic lands on platforms, stops at solid walls, collects rings, takes damage from hazards, and defeats enemies with jumping attacks. | Terrain collision works, but some enemy or hazard collisions are missing. |
| Technique | Goal structure | 5 |  | `src/states/PlayState.js` | The player completes one level by defeating Eggman. Losing all three lives opens Game Over. | Losing works, but defeating Eggman does not trigger victory. |
| Technique | Camera / scrolling | 5 |  | `src/services/Camera.js` | The camera follows Sonic through the level, stays within level boundaries, and locks at the boss arena. | The camera follows Sonic but does not lock at the boss. |
| Technique | Pause | 5 |  | `src/states/PauseState.js` | Pressing p freezes movement, enemies, the boss, and gameplay timers. Pressing it again resumes. | Sonic freezes, but other objects keep moving. |
| Technique | Juice | 10 |  | `src/effects/` | Ring collection sparkles, defeated enemies produce an explosion effect, and Sonic flashes during temporary invulnerability. | Only one effect works. |
| Technique | Sprites | 5 |  | `src/assets/, lib/Animation.js` | Sonic, enemies, rings, terrain, and Eggman use sprites. Sonic has idle, running, and jumping animations. | Some objects still use placeholder rectangles. |


## 🤖 State Diagram

This contract doesn't include **Entity state machine**, so only the game states need a diagram.

```mermaid
stateDiagram-v2
    [*] --> Title
    Title --> Instructions: Select Instructions
    Instructions --> Title: Escape
    Title --> Play: Select Start
    Play --> Pause: P
    Pause --> Play: P
    Pause --> Title: Select Quit
    Play --> Play: Lose a life, lives remain
    Play --> GameOver: Lose final life
    Play --> Victory: Defeat Eggman
    GameOver --> Play: Select Retry
    GameOver --> Title: Select Title
    Victory --> Title: Enter
```

## 🗺️ Types Table

| Thing with types | Base class | Subclasses | What the base class shares |
| ---------------- | ---------- | ---------- | -------------------------- |
| Regular enemy | `Enemy` | `Motobug`, `Crabmeat` | Position, velocity, sprite animation, collision bounds, damage handling, and defeat effects |
| Terrain | — | — | Solid blocks, platforms, and spikes are distinguished by tile data |
| Eggman | — | — | Aseparate boss class handles movement, health, the wrecking ball, and temporary invulnerability | 

`Motobug` patrols a section of ground. `Crabmeat` stays in place and periodically fires projectiles.

## 🧵 Wireframes

(Screenshots taken from BeardBear's playthrough of the 1991 game.

Link: https://www.youtube.com/watch?v=FbfZ6iDPQVc&t=170s)

![Title screen](./docs/wireframes/title_screen.png)

The title screen will be very similar to the one in the OG game. Additionally, there will be two menu options right below the game title : Start and Instructions. `w` and `s` will change the selected option, and `Enter` will confirm it.

![Gameplay](./docs/wireframes/play.png)

Just like in the original game, the score, timer, and ring counter appear in the upper-left corner. The remaining lives will be on the bottom-left corner. Sonic moves through grassy platforms, rings, enemies, and spikes, with the camera following him horizontally. A checkpoint will appear shortly before the boss arena.

![Boss](./docs/wireframes/boss_arena.png)

Sonic stands on a flat platform with room to dodge and jump. Eggman flies above the platform with a swinging wrecking ball underneath his machine. The arena fits on one screen, and the camera stays fixed during the fight.

## 🎨 Assets

### 🖼️ Images

The appropriate free sprite sheets provided by this EXTREMELY convenient site: https://www.spriters-resource.com/sega_genesis/sonicth1/

### ✏️ Fonts

- [Joystix](https://www.dafont.com/joystix.font) by Typodermic Fonts for all the text.

### 🔊 Sounds

- Sound effects for jumping, collecting rings, taking damage, etc. will be taken from Yawackhary's Sonic The Hedgehog 1 SFX folder -> https://sounds.spriters-resource.com/sega_genesis/sonicth1/asset/393819/
  
- Background music for the title screen, level, and boss encounter will be downloaded straight from Youtube.

  *Title Screen Theme*: https://youtu.be/NR9v2nRVtd0?si=bsIO6J9cDy8MB2Tr
  
  *Green Hill Zone Theme*: https://youtu.be/G-i8HYi1QH0?si=fgvRnuNHGy32qyrN

  *Eggman Theme*: https://youtu.be/AMlM0-E5CjA?si=3fcrdBeyayLV578Z


## 📦 Code Packages

No additional packages are planned at this stage. Any packages used beyond the provided course library will be listed here.

---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on _date_. Our itch.io page is _link_.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

-

What we're changing because of it:

-
