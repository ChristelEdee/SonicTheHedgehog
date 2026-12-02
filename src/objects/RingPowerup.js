import Animation from "@lib/Animation.js";
import GameObject from "@src/GameObject.js";

/** A ring monitor with a one-shot break animation. */
export default class RingPowerup extends GameObject {
	isBreaking = false;

	/**
	 *
	 * @param {number} x
	 * @param {number} y
	 * @param {Sprite} intact Intact monitor sprite.
	 * @param {readonly Sprite[]} sprites Break animation frames.
	 */
	constructor(x, y, intact, sprites) {
		super(x, y, 32, 32);

		this.intact = intact;
		this.animation = new Animation(sprites, 0.1, 1);
	}

	/** @returns {boolean} Whether this landing broke an intact monitor. */
	breakOpen() {
		if (this.isBreaking) {
			return false;
		}
		this.isBreaking = true;
		return true;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		if (this.isBreaking) {
			this.animation.update(dt);
		}
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		const frame = this.isBreaking
			? this.animation.getCurrentFrame()
			: this.intact;
		const x = this.position.x + (this.dimensions.x - frame.width) / 2;
		const y = this.position.y + this.dimensions.y - frame.height;
		frame.render(context, x, y);
	}
}
