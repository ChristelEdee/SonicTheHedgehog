import Input from "@lib/Input.js";

/**
 * A view of part of the world. Moves with the player and never shows
 * anything outside the world
 */
export default class Camera {
	/** Pixels per second the camera moves while a key is held. */
	static SPEED = 200;

	/**
	 *
	 * @param {Input} input Keyboard input.
	 * @param {number} viewportWidth
	 * @param {number} viewportHeight
	 * @param {number} worldWidth
	 * @param {number} worldHeight
	 */
	constructor(input, viewportWidth, viewportHeight, worldWidth, worldHeight) {
		this.input = input;
		this.viewportWidth = viewportWidth;
		this.viewportHeight = viewportHeight;
		this.worldWidth = worldWidth;
		this.worldHeight = worldHeight;

		// Top-left corner of the view, in world pixels. Start at the bottom-left
		// of the world, where the ground is.
		this.x = 0;
		this.y = worldHeight - viewportHeight;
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
	 * (For now) Moves the view with WASD, then keeps it inside the world.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const distance = Camera.SPEED * dt;

		if (this.input.isKeyHeld(Input.KEYS.W)) {
			this.y -= distance;
		}

		if (this.input.isKeyHeld(Input.KEYS.S)) {
			this.y += distance;
		}

		if (this.input.isKeyHeld(Input.KEYS.A)) {
			this.x -= distance;
		}

		if (this.input.isKeyHeld(Input.KEYS.D)) {
			this.x += distance;
		}

		this.x = this.clamp(this.x, this.worldWidth - this.viewportWidth);
		this.y = this.clamp(this.y, this.worldHeight - this.viewportHeight);
	}

	/**
	 * Shifts drawing into world space. Pair with resetTransform().
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	applyTransform(context) {
		// Whole pixels keep the tiles crisp.
		context.save();
		context.translate(-Math.round(this.x), -Math.round(this.y));
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	resetTransform(context) {
		context.restore();
	}
}
