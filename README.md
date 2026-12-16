# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [x] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [x] Place any assets in `assets/` and add them to `src/assets.js`.
- [x] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [ ] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [ ] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [x] Push the `slice` tag before class on December 8.
- [x] Amend your contract and add the Playtest section by December 11.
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

[Open in the contract builder](https://game.singh.gg/docs/project/contract#c=nVdNj9tGDP0rhM6qN7n6lmyDtEWLBN0APRQ5UBIlzXo-BJKy4wT57wVnpF17vUHjvcmWxCHfe3ykvlV7YnEpVtvXdaVOPVXb6j0TRfjNeS9VXQUKDbFU23-r25GdKPnqc13tXUep2lZVXXE62O1vlVMK1bYaJFR1FTFQuZ8Okbja_vK6rqbkokq1fVVXh5HYHhBub0RRSW6quupSpH9GitW2-jQS5JRqcFGU51ZdilLDgIEmj8caJpyFyh-Q9sQ1YOxg71pNfIQSFQ6Jdxai9XPn4gC0Jz6CMkZxFhFcBB0JOocDY9hUdTUhq0NfbasPkc4eFQhOxMXBHlMXSBTDVOpsU7dULOR7u_peP4DiorwMlN9Par-zvzb3cgnUKUJAXyaPLkJIewoUtYb7OUwuDjWwi4PU0GHAgQpcYzqAJuioJ1R4NwwB41MQ_DFD1KaonLwAMq2nUHctFIPTK6A4r9X4aBhjO8JEDJbyzASBeKAOXNQEAV2s4eB0hDaF4FQgRUAFTygKr19B5_qemKJCh0c5r_VtDk6lxFmoq6GZFUISfQhntxbReAt5INpdr4fxSj1QVKeO5IYiBXfRLu8ihSOMKPBX0tTMQyb3lrEJxqvMTetRhAR0tN-jVTGlImxTggu4XnaLQGDE2HlrGsPAhclnPZ0A2NCIe5dmfgpj0hGWRIG-ONGCo47kuBzegQFkLdXNk3ct6vVS0uP0YilZ29yO1O6KRfQ-HWAqCKVCbu8i-oX1evGNfo65yzJKGdGMOcIfd7-mFhqf2l2BUI8TddTLWm1zhJCYDP4IKVp4T-DdPovJGB58atDLptvoEzh_nGuBVVKgh9QEEsNK9oh7gphO07sW5KXJHoH-20zkRCaPwL_6f_Xepejazb3UueTU3FOrcmMhL4ztNnlPrZr-sm-ZiTNh0bC50RyVeAOfcGfPLJqVFlWJjRPvglPqIM42wyD1wNTaoMDG0-qFTEJ6FrHw17Cj3h9hYIxqZ-9nH-1V550eN_AGRqfZZ9KsS4JtEi0H93TO4EktFtwneSyrTKjMY8mdujUexpisy9bEr2-RC_aKw0OTRH6OuOI2y2BYifO0Jy83b5PIG6aIF-Qtx9gMEsCWkxSM0Z4u9owgBxcHA-LA1GYSG_R-A3fuC-zRu26dXIa1rDNqdGExeKUwJUY-PqUHGtKDrTH23jkTS2KKO5JVM7mZDRRazlh93zI-yw26RAJGirF2LRlt8lf4lXfNjenG2Yq2uZebE-iX64u2Oich_wseY5dNbfKofeJgHGqaxKaiJIP5gN5LDW1Rqay9cQZSzynAiF-RO1mmRMZKHow-c7IyhqrY7p4aGTHbatKuZWUYT12M8hxLvJz0-GSZuy9cv4aEL1u_Pno8_njtsjWU2EbE5Enz5CDI_JjdF3gMi6V54M_S9qYjHZmK_QukiaLAe1tjP-yJzyFb3jnB6WncR00qu2EgXlfgq-WJV2_uxHvXktzcYiC-dAEDqc23oE_ep4NA0aSOnOZhLEuUAWaSxGPRkIsriGmOHbKjRXA2vrJq7TVzsGInl8Py2TMzditUFuo00rVYTTi_UFH20fK8pD4yZXXDBD0TfSU52eGXJqsfMi6QrF9DYMmzbOAhiFPAwZqNSeZATzqxQLIcU3SVdLQpWUYy7IgmO_4F3XY_u2uX277Pe8A5HrYVrJ5kXiET8s5buqtLP1jPxKmbW3Py_GGSsreUqAWnpV6PYtt9N5vD_Xh-PPMBZK1dApZevBYUmfhKUGyDU3P9N-ty_rzBn2hj9e1is6XyxSRmIZCJnZJsFjRsc3WdfWHzHGP-QLQXHhx8PfZCOva9vchE1Hmfg08eWxqT74htXVGMg6efhOnz9_8A) · Fingerprint `537407`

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
| Technique | Collision | 10 |  | `lib/Collision.js/, src/level/, src/entities/Sonic.js` | Sonic lands on platforms, stops at solid walls, collects rings, takes damage from hazards, and defeats enemies with jumping attacks. | Terrain collision works, but some enemy or hazard collisions are missing. |
| Technique | Goal structure | 5 |  | `src/states/PlayState.js` | The player completes one level by defeating Eggman. Losing all three lives opens Game Over. | Losing works, but defeating Eggman does not trigger victory. |
| Technique | Camera / scrolling | 5 |  | `src/services/Camera.js` | The camera follows Sonic through the level, stays within level boundaries, and locks at the boss arena. | The camera follows Sonic but does not lock at the boss. |
| Technique | Pause | 5 |  | `src/states/PauseState.js` | Pressing p freezes movement, enemies, the boss, and gameplay timers. Pressing it again resumes. | Sonic freezes, but other objects keep moving. |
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

Video shared with Vik in Teams on _date_. Our itch.io page is _link_.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

- That the game is well advanced and easily understandable!

- Sonic's acceleration/deceleration feels too slow, which makes him hard to control when platforming or after getting hurt.

What we're changing because of it:

- Sonic's acceleration/deceleration values, which I already changed once my sister playtested when I got home. It feels way better now!
