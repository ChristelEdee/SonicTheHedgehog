import Animation from "@lib/Animation.js";
import GameObject from "@src/GameObject.js";

/** A spinning ring placed in the level. */
export default class Ring extends GameObject {
	isCollected = false;

	/**
	 *
	 * @param {number} x Ring's x position
	 * @param {number} y Ring's y position
	 * @param {readonly Sprite[]} sprites Shared ring frames.
	 */
	constructor(x, y, sprites) {
		super(x, y, 16, 16);

		this.animation = new Animation(sprites, 0.1);
	}

	/**
	 * Updating the ring animation.
	 * @param {number} dt
	 */
	update(dt) {
		this.animation.update(dt);
	}

	/**
	 * Rendering a ring on the map.
	 * @param {CanvasRenderingContext2D} context
	 */
	render(context) {
		this.animation
			.getCurrentFrame()
			.render(
				context,
				Math.round(this.position.x),
				Math.round(this.position.y),
			);
	}
}
