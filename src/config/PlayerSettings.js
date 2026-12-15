import { TILE_SIZE } from "./config.js";

/**
 * Player tuning values. Distances are in tiles and times in seconds, so the
 * numbers stay meaningful if the tile size changes.
 *
 * @type {PlayerSettingValues}
 */
export const PlayerSettings = {
	walkSpeed: 12,
	runSpeed: 19,
	acceleration: 11.5,
	deceleration: 12,
	turnDeceleration: 36,
	jumpHeight: 9,
	timeToApex: 0.44,
	maxFallSpeed: 20,
	hitJumpHeight: 5,
	hitJumpDistance: 0.5,
};

/**
 * Gravity in px/s², chosen so a jump reaches jumpHeight in timeToApex.
 *
 * @returns {number} Gravity.
 */
export function getGravity() {
	const height = PlayerSettings.jumpHeight * TILE_SIZE;

	return (2 * height) / PlayerSettings.timeToApex ** 2;
}

/**
 * Upward velocity in px/s that reaches a height under gravity.
 *
 * @param {number} heightInTiles Peak height.
 * @returns {number} Negative (upward) velocity.
 */
export function getLaunchVelocity(heightInTiles) {
	return -Math.sqrt(2 * getGravity() * heightInTiles * TILE_SIZE);
}

/**
 * Converts a tile-based setting to pixels.
 *
 * @param {number} tiles Value in tiles (or tiles per second, etc.).
 * @returns {number} Value in pixels.
 */
export function toPixels(tiles) {
	return tiles * TILE_SIZE;
}
