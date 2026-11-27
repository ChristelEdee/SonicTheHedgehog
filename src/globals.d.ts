import type AnimationValue from "@lib/Animation.js";
import type SpriteValue from "@lib/Sprite.js";

// Every typedef used by more than one file goes in here, so the whole game
// shares one definition. A typedef only one file uses can stay in that file.
//
// For example:
//
// /** Where an enemy spawns, read from a level's JSON. */
// type SpawnPoint = {
// 	x: number;
// 	y: number;
// 	type: EnemyType;
// };

declare global {
	type SpriteAnimation = AnimationValue<SpriteValue>;

	/** One frame's rectangle on a sprite sheet, used by Sprite.loadByConfig(). */
	type SpriteFrameDefinition = {
		x: number;
		y: number;
		width: number;
		height: number;
	};

	/** One size's animations for a character. */
	type PlayerAnimationSet = {
		readonly idle: SpriteAnimation;
		readonly walk: SpriteAnimation;
		readonly run: SpriteAnimation;
		readonly jump: SpriteAnimation;
		readonly hit: SpriteAnimation;
		readonly death: SpriteAnimation;
		readonly lookup: SpriteAnimation;
		readonly duck: SpriteAnimation;
	};

	/** Sprite-sheet frames by animation name. */
	type SpriteConfig = Record<string, readonly SpriteFrameDefinition[]>;

	// Uncomment if you load lib/Matter.js in index.html.
	// // biome-ignore lint/suspicious/noExplicitAny: this copy of Matter ships without types.
	// const Matter: any;
}
