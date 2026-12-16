/**
 * Game Name: Green Hills
 *
 * Author: Christel Edee
 *
 * Brief description: It's Sonic The Hedgehog, but shorter. Walmart version.
 *
 * Asset sources
 */

import Canvas from "@lib/Canvas.js";
import Game from "@lib/Game.js";
import {
	fontDefinitions,
	imageDefinitions,
	soundDefinitions,
} from "./assets.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH, PIXEL_ART } from "./config/config.js";
import { StateName } from "./enums.js";
import BossPlayState from "./states/BossPlayState.js";
import GameOverState from "./states/GameOverState.js";
import InstructionsState from "./states/InstructionsState.js";
import LevelResultsState from "./states/LevelResultsState.js";
import PauseState from "./states/PauseState.js";
import PlayState from "./states/PlayState.js";
import TitleScreenState from "./states/TitleScreenState.js";
import VictoryState from "./states/VictoryState.js";

const game = new Game(
	new Canvas(CANVAS_WIDTH, CANVAS_HEIGHT, { pixelArt: PIXEL_ART }),
	fontDefinitions,
	imageDefinitions,
	soundDefinitions,
);

game.addState(StateName.TitleScreen, TitleScreenState);
game.addState(StateName.Instructions, InstructionsState);
game.addState(StateName.Play, PlayState);
game.addState(StateName.Pause, PauseState);
game.addState(StateName.GameOver, GameOverState);
game.addState(StateName.LevelResults, LevelResultsState);
game.addState(StateName.Boss, BossPlayState);
game.addState(StateName.Victory, VictoryState);

game.services.stateMachine.change(StateName.TitleScreen);
game.start();
