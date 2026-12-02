import Sonic from "@src/entities/Sonic.js";

/**
 * A view of part of the world. Moves with the player and never shows
 * anything outside the world
 */
export default class Camera {
	/** Extra space above the player, in world pixels. */
	static VERTICAL_LOOK_AHEAD = 97;
	/** Space to keep between Sonic's hitbox and the vertical screen edges. */
	static VERTICAL_MARGIN = 24;
	/** How quickly the camera eases back into its grounded framing. */
	static VERTICAL_FOLLOW_RATE = 8;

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
		this.snapToPlayer();
	}

	/** Immediately restores the opening framing after a respawn. */
	snapToPlayer() {
		const { player, viewportHeight } = this;
		this.y =
			player.position.y +
			player.dimensions.y / 2 -
			viewportHeight / 2 -
			Camera.VERTICAL_LOOK_AHEAD;
		this.update(0);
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
	 * Preserves the vertical view in the air, shifting only near a screen edge.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const centerX = this.player.position.x + this.player.dimensions.x / 2;
		const centerY = this.player.position.y + this.player.dimensions.y / 2;

		this.x = this.clamp(
			centerX - this.viewportWidth / 2,
			this.worldWidth - this.viewportWidth,
		);
		if (this.player.isOnGround) {
			const targetY = this.clamp(
				centerY - this.viewportHeight / 2 - Camera.VERTICAL_LOOK_AHEAD,
				this.worldHeight - this.viewportHeight,
			);
			const blend = 1 - Math.exp(-Camera.VERTICAL_FOLLOW_RATE * dt);
			this.y += (targetY - this.y) * blend;
		}

		const halfHeight = this.player.dimensions.y / 2;
		const margin = Math.min(
			Camera.VERTICAL_MARGIN,
			Math.max(0, this.viewportHeight / 2 - halfHeight),
		);
		const minY = centerY + halfHeight + margin - this.viewportHeight;
		const maxY = centerY - halfHeight - margin;
		this.y = this.clamp(
			Math.max(minY, Math.min(maxY, this.y)),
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
