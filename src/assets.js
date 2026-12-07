// Central manifest passed to Game while it constructs image, font, and sound services.
// Add an entry here for every asset in assets/, using a name from enums.js.

import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./config/config.js";
import {
	CharacterName,
	FontName,
	ImageName,
	MusicName,
	SoundName,
	SpriteSheetsName,
	TileName,
} from "./enums.js";

/**
 * Font assets loaded during game initialization.
 *
 * @type {readonly FontDefinition[]}
 */
export const fontDefinitions = [
	{
		name: FontName.Joystix,
		path: "./assets/fonts/Joystix.ttf",
	},
];

/**
 * Image assets loaded during game initialization.
 *
 * @type {readonly ImageDefinition[]}
 */
export const imageDefinitions = [
	//----Characters, Entities, Objects, and Title Screen Spritesheets---------
	{
		name: CharacterName.Sonic,
		path: "./assets/images/Entities/sonic.png",
		width: 940,
		height: 1104,
	},

	{
		name: CharacterName.Eggman,
		path: "./assets/images/Entities/eggman_bg_removed.png",
		width: 665,
		height: 1701,
	},

	{
		name: SpriteSheetsName.Badniks,
		path: "./assets/images/Entities/badniks_bg_removed.png",
		width: 1430,
		height: 1087,
	},

	{
		name: SpriteSheetsName.Objects2,
		path: "./assets/images/objects/objects2.png",
		width: 814,
		height: 1290,
	},

	{
		name: SpriteSheetsName.CommonObjects,
		path: "./assets/images/objects/common_objects.png",
		width: 712,
		height: 1014,
	},

	{
		name: SpriteSheetsName.TitleScreen,
		path: "./assets/images/Title/title-screen-sprites_bg_removed.png",
		width: 1072,
		height: 3413,
	},

	{
		name: ImageName.TitleScreenBackground,
		path: "./assets/images/Title/title_screen_background.jpg",
		width: CANVAS_WIDTH,
		height: CANVAS_HEIGHT,
	},

	//----------- TILES ------------------
	{
		name: TileName.TwoHops,
		path: "./assets/images/tilesets/2-hops.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.Background1,
		path: "./assets/images/tilesets/background1.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.Background2,
		path: "./assets/images/tilesets/background2.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.Background3,
		path: "./assets/images/tilesets/background3.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.Bridge,
		path: "./assets/images/tilesets/bridge.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.BumpyStraightNoTrees,
		path: "./assets/images/tilesets/bumpy-straight-no-trees.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.BumpyStraight,
		path: "./assets/images/tilesets/bumpy-straight.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.DownHill,
		path: "./assets/images/tilesets/down-hill.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.EdgeLeft,
		path: "./assets/images/tilesets/edge-left.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.EdgeRight,
		path: "./assets/images/tilesets/edge-right.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.HopWithBackground,
		path: "./assets/images/tilesets/hop-with-background.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.Hop,
		path: "./assets/images/tilesets/hop.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.Mountain,
		path: "./assets/images/tilesets/mountain.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.SlopeDown,
		path: "./assets/images/tilesets/slope-down.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.SlopeUp,
		path: "./assets/images/tilesets/slope-up.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.StraightNoTrees,
		path: "./assets/images/tilesets/straight-no-trees.png",
		width: 256,
		height: 256,
	},

	{
		name: TileName.UpHill,
		path: "./assets/images/tilesets/up-hill.png",
		width: 256,
		height: 256,
	},
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [
	//------------- SFX ------------------
	{
		name: SoundName.Jump,
		path: "./assets/sounds/SFX/jump.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.Ring,
		path: "./assets/sounds/SFX/ring.wav",
		volume: 0.5,
	},

	{
		name: SoundName.RingLoss,
		path: "./assets/sounds/SFX/RingLoss.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.Death,
		path: "./assets/sounds/SFX/Death.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.SpikeDeath,
		path: "./assets/sounds/SFX/DeathSpike.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.BadnikDeath,
		path: "./assets/sounds/SFX/BadnikDefeated.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.EggmanHit,
		path: "./assets/sounds/SFX/BossHit.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.Powerup,
		path: "./assets/sounds/SFX/Powerup.wav",
		size: 2,
		volume: 0.5,
	},

	{
		name: SoundName.Sign,
		path: "./assets/sounds/SFX/Signpost.wav",
		size: 2,
		volume: 0.5,
	},

	// ------------ MUSIC -----------------
	{
		name: MusicName.TitleScreen,
		path: "./assets/sounds/Music/TitleScreen.mp3",
		size: 1,
		volume: 0.5,
	},

	{
		name: MusicName.InstructionsScreen,
		path: "./assets/sounds/Music/InstructionScreen.mp3",
		size: 1,
		volume: 0.5,
		loop: true,
	},

	{
		name: MusicName.GreenHillZone,
		path: "./assets/sounds/Music/GreenHillZone.mp3",
		size: 1,
		volume: 0.5,
		loop: true,
	},

	{
		name: MusicName.Invincibile,
		path: "./assets/sounds/Music/Invincible.mp3",
		size: 1,
		volume: 0.5,
		loop: true,
	},

	{
		name: MusicName.Robotnik,
		path: "./assets/sounds/Music/RobotnikTheme.mp3",
		size: 1,
		volume: 0.5,
		loop: true,
	},

	{
		name: MusicName.ZoneClear,
		path: "./assets/sounds/Music/ZoneClear.mp3",
		size: 1,
		volume: 0.5,
	},

	{
		name: MusicName.Victory,
		path: "./assets/sounds/Music/Victory.mp3",
		size: 1,
		volume: 0.5,
		loop: true,
	},

	{
		name: MusicName.GameOver,
		path: "./assets/sounds/Music/GameOver.mp3",
		size: 1,
		volume: 0.5,
		loop: true,
	},
];
