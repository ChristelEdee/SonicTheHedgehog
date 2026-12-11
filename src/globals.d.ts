import type AnimationValue from "@lib/Animation.js";
import type CanvasValue from "@lib/Canvas.js";
import type GraphicValue from "@lib/Graphic.js";
import type SpriteValue from "@lib/Sprite.js";
import type VectorValue from "@lib/Vector.js";
import type PlayerEntity from "./entities/Sonic.js";
import type GameObjectEntity from "./GameObject.js";
import type CameraService from "./services/Camera.js";
import type MapService from "./services/Map.js";
import type TileService from "./services/Tile.js";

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
	/** Player inventory carried from Green Hill into the boss arena. */
	type BossEntryStats = { rings: number; lives: number };

	// Runtime class aliases used by JSDoc across the application.
	type Camera = CameraService;
	type Canvas = CanvasValue;
	/** The level's tile map. */
	type TileMap = MapService;
	type GameObject = GameObjectEntity;
	type Graphic = GraphicValue;
	type Player = PlayerEntity;
	type Sprite = SpriteValue;
	type Tile = TileService;
	type Vector = VectorValue;
	type SpriteAnimation = AnimationValue<SpriteValue>;

	/** A Tiled layer with row-major global tile IDs. */
	type MapLayerDefinition = {
		readonly name: string;
		readonly tiles: readonly number[];
	};

	/** Tiled's global ID range and image path for a tileset. */
	type MapTilesetDefinition = {
		readonly firstGid: number;
		readonly columns: number;
		readonly tileCount: number;
		readonly imageSource: string;
	};

	/** Level data exported from Tiled; see src/config/map.js. */
	type MapDefinition = {
		readonly width: number;
		readonly height: number;
		readonly tileWidth: number;
		readonly tileHeight: number;
		readonly spawn: { readonly x: number; readonly y: number };
		readonly tilesets: readonly MapTilesetDefinition[];
		readonly layers: readonly MapLayerDefinition[];
	};

	/** One frame's rectangle on a sprite sheet, used by Sprite.loadByConfig(). */
	type SpriteFrameDefinition = {
		x: number;
		y: number;
		width: number;
		height: number;
	};

	/** Sprite-sheet frames by animation name. */
	type SpriteConfig = Record<string, readonly SpriteFrameDefinition[]>;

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

	/** Player tuning; see src/config/PlayerSettings.js for units. */
	type PlayerSettingValues = {
		walkSpeed: number;
		runSpeed: number;
		acceleration: number;
		deceleration: number;
		turnDeceleration: number;
		jumpHeight: number;
		timeToApex: number;
		maxFallSpeed: number;
		hitJumpHeight: number;
		hitJumpDistance: number;
	};

	// Uncomment if you load lib/Matter.js in index.html.
	// // biome-ignore lint/suspicious/noExplicitAny: this copy of Matter ships without types.
	// const Matter: any;
}
