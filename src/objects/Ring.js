import Animation from "@lib/Animation.js";
import GameObject from "@src/GameObject.js";

/** A spinning ring placed in the level. */
export default class Ring extends GameObject {
	static SCATTER_LIFESPAN = 3;
	isCollected = false;

	/** @type {number | null} Seconds left, or null for a placed ring. */
	lifespan = null;

	get canCollect() {
		return (
			this.lifespan === null ||
			(this.lifespan > 0 && this.lifespan <= Ring.SCATTER_LIFESPAN - 0.35)
		);
	}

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
	 * Moves a dropped ring and bounces it off terrain.
	 * @param {number} dt Elapsed seconds.
	 * @param {TileMap} map Level collision data.
	 */
	updateScatter(dt, map) {
		if (this.lifespan === null) {
			return;
		}
		this.lifespan = this.lifespan - dt <= 1e-9 ? 0 : this.lifespan - dt;
		const { position, dimensions, velocity } = this;
		const maxX = map.width * map.tileWidth - dimensions.x;
		position.x += velocity.x * dt;
		if (position.x < 0 || position.x > maxX) {
			position.x = Math.max(0, Math.min(position.x, maxX));
			velocity.x *= -0.65;
		}
		const previousFeet = position.y + dimensions.y;
		velocity.y += 420 * dt;
		position.y += velocity.y * dt;
		const feet = position.y + dimensions.y;
		const centerX = position.x + dimensions.x / 2;
		for (
			let row = Math.floor(previousFeet / map.tileHeight);
			row <= Math.floor(feet / map.tileHeight);
			row++
		) {
			const floor = map.getFloorAt(centerX, row);
			if (floor !== null && floor >= previousFeet && floor <= feet) {
				position.y = floor - dimensions.y;
				velocity.y = -velocity.y * 0.55;
				break;
			}
		}
	}

	/**
	 * Rendering a ring on the map.
	 * @param {CanvasRenderingContext2D} context
	 */
	render(context) {
		//---Rendering the flickering before dropped rings dissapear----
		const hidden =
			this.lifespan !== null &&
			this.lifespan <= 1 &&
			Math.floor(this.lifespan * 12) % 2 === 0;
		context.save();
		if (hidden) context.globalAlpha *= 0.3;
		//-------------------------------------------------------------

		this.animation
			.getCurrentFrame()
			.render(
				context,
				Math.round(this.position.x),
				Math.round(this.position.y),
			);
		context.restore();
	}
}
