import Animation from "@lib/Animation.js";
import GameObject from "@src/GameObject.js";

/** Shared animation, collision bounds, and defeat handling for Badniks. */
export default class Enemy extends GameObject {
	flipDirection = false;
	isDefeated = false;

	/**
	 * @param {number} x Left edge of the hitbox.
	 * @param {number} y Top edge of the hitbox.
	 * @param {number} width Hitbox width.
	 * @param {number} height Hitbox height.
	 * @param {readonly Sprite[]} frames Sprite frames.
	 */
	constructor(x, y, width, height, frames) {
		super(x, y, width, height);
		this.animation = new Animation(frames, 0.1);
	}

	/** @returns {CollisionRectangle} Hitbox in world coordinates. */
	getHitbox() {
		return {
			x: this.position.x,
			y: this.position.y,
			width: this.dimensions.x,
			height: this.dimensions.y,
		};
	}

	/**
	 * @returns {boolean} Whether this hit defeated the enemy.
	 */
	takeDamage() {
		if (this.isDefeated) {
			return false;
		}

		this.isDefeated = true;
		return true;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		if (!this.isDefeated) {
			this.animation.update(dt);
		}
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		if (this.isDefeated) {
			return;
		}
		const frame = this.animation.getCurrentFrame();
		const centerX = Math.round(this.position.x + this.dimensions.x / 2);
		const feetY = Math.round(this.position.y + this.dimensions.y);
		context.save();
		context.translate(centerX, feetY);
		if (this.flipDirection) {
			context.scale(-1, 1);
		}
		frame.render(context, -frame.width / 2, -frame.height);
		context.restore();
	}
}
