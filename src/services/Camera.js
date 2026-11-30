import Input from "@lib/Input.js";
import Sonic from "@src/entities/Sonic.js";

/**
 * A view of part of the world. Moves with the player and never shows
 * anything outside the world
 */
export default class Camera {
	/**
	 *
	 * @param {Sonic} player Player to follow.
	 * @param {number} viewportWidth
	 * @param {number} viewportHeight
	 * @param {number} worldWidth
	 * @param {number} worldHeight
	 */
	constructor(player, viewportWidth, viewportHeight, worldWidth, worldHeight) {
		this.player = player;
		this.viewportWidth = viewportWidth;
		this.viewportHeight = viewportHeight;
		this.worldWidth = worldWidth;
		this.worldHeight = worldHeight;

		// Top-left corner of the view, in world pixels.
		this.x = 0;
		this.y = 0;
		this.update();
	}

	/**
	 * @param {number} value Camera coordinate.
	 * @param {number} max Largest coordinate that keeps the view in the world.
	 * @returns {number} Value limited to 0..max.
	 */
	clamp(value, max) {
		return Math.max(0, Math.min(max, value));
	}

	/**
	 * Centres the view on the player.
	 *
	 * @returns {void}
	 */
	update() {
		const centerX = this.player.position.x + this.player.dimensions.x / 2;
		const centerY = this.player.position.y + this.player.dimensions.y / 2;

		this.x = this.clamp(
			centerX - this.viewportWidth / 2,
			this.worldWidth - this.viewportWidth,
		);
		this.y = this.clamp(
			centerY - this.viewportHeight / 2,
			this.worldHeight - this.viewportHeight,
		);
	}

	/**
	 * Shifts drawing into world space. Pair with resetTransform().
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	applyTransform(context) {
		const playerX = this.player.position.x;
		const playerY = this.player.position.y;
		const x = Math.round(playerX) - Math.round(playerX - this.x);
		const y = Math.round(playerY) - Math.round(playerY - this.y);

		context.save();
		context.translate(-x, -y);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	resetTransform(context) {
		context.restore();
	}
}
