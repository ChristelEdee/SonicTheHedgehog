// Logical canvas units; Canvas scales these to fit the browser window.
export const TILE_SIZE = 16;
export const CANVAS_WIDTH = TILE_SIZE * 24;
export const CANVAS_HEIGHT = TILE_SIZE * 18;

// Set to true for pixel-art games so sprites stay crisp when the canvas scales.
export const PIXEL_ART = true;

// Press this key in game to show or hide the debug panel.
export const DEBUG_TOGGLE_KEY = "Q";

/** @type {SpriteConfig} */
export const sonicSpriteConfig = {
	idle: [{ x: 8, y: 44, width: 32, height: 42 }],
	walk: [
		{ x: 272, y: 44, width: 48, height: 42 },
		{ x: 338, y: 44, width: 48, height: 42 },
		{ x: 404, y: 44, width: 48, height: 42 },
		{ x: 470, y: 44, width: 48, height: 42 },
		{ x: 536, y: 44, width: 48, height: 42 },
		{ x: 602, y: 44, width: 48, height: 42 },
		{ x: 668, y: 44, width: 48, height: 42 },
		{ x: 734, y: 44, width: 48, height: 42 },
	],
	run: [
		{ x: 798, y: 44, width: 32, height: 42 },
		{ x: 832, y: 44, width: 32, height: 42 },
		{ x: 866, y: 44, width: 32, height: 42 },
		{ x: 900, y: 44, width: 32, height: 42 },
	],
	// The sheet labels Sonic's curled jump poses as Roll.
	jump: [
		{ x: 8, y: 280, width: 32, height: 32 },
		{ x: 42, y: 280, width: 32, height: 32 },
		{ x: 76, y: 280, width: 32, height: 32 },
		{ x: 110, y: 280, width: 32, height: 32 },
		{ x: 144, y: 280, width: 32, height: 32 },
	],
	hit: [
		{ x: 286, y: 442, width: 48, height: 42 },
		{ x: 352, y: 442, width: 48, height: 42 },
	],
	death: [{ x: 424, y: 442, width: 48, height: 42 }],
	lookup: [{ x: 8, y: 356, width: 32, height: 42 }],
	duck: [{ x: 184, y: 280, width: 32, height: 32 }],
};

/** @type {SpriteConfig} */
export const sonicCelebrationSpriteConfig = {
	breakdance: [
		{ x: 410, y: 904, width: 64, height: 64 },
		{ x: 476, y: 904, width: 64, height: 64 },
		{ x: 542, y: 904, width: 64, height: 64 },
		{ x: 608, y: 904, width: 64, height: 64 },
		{ x: 674, y: 904, width: 64, height: 64 },
		{ x: 740, y: 904, width: 64, height: 64 },
		{ x: 806, y: 904, width: 64, height: 64 },
	],
	celebration: [
		{ x: 488, y: 420, width: 32, height: 64 },
		{ x: 522, y: 420, width: 32, height: 64 },
	],
};

// The last break frame keeps only the casing, after the reward icon clears.
const brokenMonitorFrame = { x: 212, y: 210, width: 32, height: 16 };

/** Frame rectangles for SpriteSheetsName.Objects2. @type {SpriteConfig} */
export const objectSpriteConfig = {
	explosion: [
		{ x: 8, y: 750, width: 64, height: 64 },
		{ x: 74, y: 750, width: 64, height: 64 },
		{ x: 140, y: 750, width: 64, height: 64 },
		{ x: 206, y: 750, width: 64, height: 64 },
		{ x: 272, y: 750, width: 64, height: 64 },
	],
	invincibilitySparkles: [
		{ x: 410, y: 108, width: 64, height: 64 },
		{ x: 476, y: 108, width: 64, height: 64 },
		{ x: 542, y: 108, width: 64, height: 64 },
		{ x: 608, y: 108, width: 64, height: 64 },
	],
	ring: [
		{ x: 8, y: 22, width: 16, height: 16 },
		{ x: 26, y: 22, width: 16, height: 16 },
		{ x: 44, y: 22, width: 16, height: 16 },
		{ x: 62, y: 22, width: 16, height: 16 },
		{ x: 80, y: 22, width: 16, height: 16 },
		{ x: 98, y: 22, width: 16, height: 16 },
		{ x: 116, y: 22, width: 16, height: 16 },
		{ x: 134, y: 22, width: 16, height: 16 },
	],

	// Up, right, down, left.
	spikes: [
		{ x: 344, y: 750, width: 32, height: 32 },
		{ x: 378, y: 750, width: 32, height: 32 },
		{ x: 412, y: 750, width: 32, height: 32 },
		{ x: 446, y: 750, width: 32, height: 32 },
	],
	// Rings, invincibility, extra life.
	monitor: [
		{ x: 8, y: 194, width: 32, height: 32 },
		{ x: 110, y: 194, width: 32, height: 32 },
		{ x: 144, y: 194, width: 32, height: 32 },
	],
	// Break frames include the debris and the reward icon rising above it.
	ringMonitorBreak: [
		{ x: 8, y: 228, width: 64, height: 64 },
		{ x: 74, y: 228, width: 64, height: 64 },
		{ x: 140, y: 228, width: 64, height: 64 },
		{ x: 206, y: 228, width: 64, height: 64 },
		{ x: 272, y: 228, width: 64, height: 64 },
		{ x: 338, y: 228, width: 64, height: 64 },
		{ x: 404, y: 228, width: 64, height: 64 },
		{ x: 470, y: 228, width: 64, height: 64 },
		{ x: 536, y: 228, width: 64, height: 64 },
		{ x: 602, y: 228, width: 64, height: 64 },
		{ x: 668, y: 228, width: 64, height: 64 },
		brokenMonitorFrame,
	],
	invincibilityMonitorBreak: [
		{ x: 8, y: 426, width: 64, height: 64 },
		{ x: 74, y: 426, width: 64, height: 64 },
		{ x: 140, y: 426, width: 64, height: 64 },
		{ x: 206, y: 426, width: 64, height: 64 },
		{ x: 272, y: 426, width: 64, height: 64 },
		{ x: 338, y: 426, width: 64, height: 64 },
		{ x: 404, y: 426, width: 64, height: 64 },
		{ x: 470, y: 426, width: 64, height: 64 },
		{ x: 536, y: 426, width: 64, height: 64 },
		{ x: 602, y: 426, width: 64, height: 64 },
		{ x: 668, y: 426, width: 64, height: 64 },
		brokenMonitorFrame,
	],
	lifeMonitorBreak: [
		{ x: 8, y: 492, width: 64, height: 64 },
		{ x: 74, y: 492, width: 64, height: 64 },
		{ x: 140, y: 492, width: 64, height: 64 },
		{ x: 206, y: 492, width: 64, height: 64 },
		{ x: 272, y: 492, width: 64, height: 64 },
		{ x: 338, y: 492, width: 64, height: 64 },
		{ x: 404, y: 492, width: 64, height: 64 },
		{ x: 470, y: 492, width: 64, height: 64 },
		{ x: 536, y: 492, width: 64, height: 64 },
		{ x: 602, y: 492, width: 64, height: 64 },
		{ x: 668, y: 492, width: 64, height: 64 },
		brokenMonitorFrame,
	],

	//Used in the HUD
	lifeIcon: [{ x: 692, y: 492, width: 16, height: 16 }],
};

/** Ring pickup sparkles in the common objects sheet. @type {SpriteConfig} */
export const ringSparkleSpriteConfig = {
	sparkle: [
		{ x: 112, y: 198, width: 16, height: 16 },
		{ x: 136, y: 198, width: 16, height: 16 },
		{ x: 160, y: 198, width: 16, height: 16 },
		{ x: 184, y: 198, width: 16, height: 16 },
	],
};

/** Game Over lettering in the common objects sheet. @type {SpriteConfig} */
export const gameOverSpriteConfig = {
	game: [{ x: 472, y: 407, width: 64, height: 16 }],
	over: [{ x: 552, y: 407, width: 64, height: 16 }],
};

/** Frame rectangles for SpriteSheetsName.CommonObjects. @type {SpriteConfig} */
export const signSpritesConfig = {
	// Center each frame on the same post position because the widths vary.
	eggmanSpin: [
		{ x: 244, y: 678, width: 48, height: 48 },
		{ x: 300, y: 706, width: 32, height: 48 },
		{ x: 340, y: 706, width: 8, height: 48 },
		{ x: 356, y: 706, width: 32, height: 48 },
	],
	sonicSpin: [
		{ x: 244, y: 734, width: 48, height: 48 },
		{ x: 300, y: 706, width: 32, height: 48 },
		{ x: 340, y: 706, width: 8, height: 48 },
		{ x: 356, y: 706, width: 32, height: 48 },
	],
};

/** Frame rectangles for SpriteSheetsName.Badniks. @type {SpriteConfig} */
export const enemySpriteConfig = {
	// Two walk poses, two raised-claw poses, then the firing pose.
	crabmeat: [
		{ x: 24, y: 202, width: 48, height: 32 },
		{ x: 80, y: 202, width: 48, height: 32 },
		{ x: 136, y: 198, width: 48, height: 39 },
		{ x: 192, y: 198, width: 48, height: 39 },
		{ x: 248, y: 202, width: 48, height: 32 },
	],
	motobug: [
		{ x: 173, y: 275, width: 48, height: 30 },
		{ x: 229, y: 275, width: 48, height: 30 },
		{ x: 173, y: 315, width: 48, height: 29 },
		{ x: 229, y: 315, width: 48, height: 29 },
	],
	fireball: [{ x: 304, y: 222, width: 16, height: 16 }],
};

/** Frame rectangles for CharacterName.Eggman. @type {SpriteConfig} */
export const eggmanSpriteConfig = {
	eggmanOnEggmobile: [{ x: 472, y: 232, width: 64, height: 50 }],
	// Repeat this link between the Eggmobile and the ball.
	chainPiece: [{ x: 32, y: 707, width: 16, height: 16 }],
	hugeBall: [{ x: 24, y: 651, width: 48, height: 48 }],
	explosion: [
		{ x: 464, y: 459, width: 16, height: 16 },
		{ x: 488, y: 459, width: 16, height: 16 },
		{ x: 512, y: 455, width: 24, height: 24 },
		{ x: 544, y: 455, width: 24, height: 24 },
	],
};

/** Frame rectangles for SpriteSheetsName.TitleScreen. @type {SpriteConfig} */
export const titleScreenSpriteConfig = {
	// Full foreground frames in sheet order. The last three are the finger wag.
	foreground: [
		{ x: 24, y: 520, width: 320, height: 224 },
		{ x: 352, y: 520, width: 320, height: 224 },
		{ x: 680, y: 520, width: 320, height: 224 },
		{ x: 24, y: 752, width: 320, height: 224 },
		{ x: 352, y: 752, width: 320, height: 224 },
		{ x: 680, y: 752, width: 320, height: 224 },
		{ x: 24, y: 984, width: 320, height: 224 },
		{ x: 352, y: 984, width: 320, height: 224 },
		{ x: 680, y: 984, width: 320, height: 224 },
		{ x: 24, y: 1216, width: 320, height: 224 },
		{ x: 352, y: 1216, width: 320, height: 224 },
		{ x: 680, y: 1216, width: 320, height: 224 },
		{ x: 24, y: 1448, width: 320, height: 224 },
		{ x: 352, y: 1448, width: 320, height: 224 },
		{ x: 680, y: 1448, width: 320, height: 224 },
		{ x: 24, y: 1680, width: 320, height: 224 },
		{ x: 352, y: 1680, width: 320, height: 224 },
		{ x: 680, y: 1680, width: 320, height: 224 },
	],
};
