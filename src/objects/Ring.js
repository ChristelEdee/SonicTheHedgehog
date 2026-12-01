import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { objectSpriteConfig } from "@src/config/config.js";
import GameObject from "@src/GameObject.js";

export default class Ring extends GameObject {
	isCollected = false;

	/**
	 *
	 * @param {number} x Ring's x position
	 * @param {number} y Ring's y position
	 * @param {Graphic} spriteSheet
	 */
	constructor(x, y, spriteSheet) {
		super(x, y, 16, 16);

		const sprites = Sprite.loadByConfig(spriteSheet, objectSpriteConfig).ring;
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
