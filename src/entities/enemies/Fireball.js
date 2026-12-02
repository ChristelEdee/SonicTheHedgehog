import GameObject from "@src/GameObject.js";

/** A projectile launched outward from one of Crabmeat's claws. */
export default class Fireball extends GameObject {
	lifespan = 2;

	/**
	 * @param {number} x Center X at launch.
	 * @param {number} y Center Y at launch.
	 * @param {number} direction Horizontal launch direction.
	 * @param {Sprite} sprite Projectile sprite.
	 */
	constructor(x, y, direction, sprite) {
		super(
			x - sprite.width / 2,
			y - sprite.height / 2,
			sprite.width,
			sprite.height,
		);
		this.sprite = sprite;
		this.velocity.x = direction * 120;
		this.velocity.y = -145;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		this.lifespan -= dt;
		this.velocity.y += 330 * dt;
		this.position.x += this.velocity.x * dt;
		this.position.y += this.velocity.y * dt;
	}

	/** @returns {CollisionRectangle} Projectile hitbox. */
	getHitbox() {
		return {
			x: this.position.x,
			y: this.position.y,
			width: this.dimensions.x,
			height: this.dimensions.y,
		};
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		this.sprite.render(
			context,
			Math.round(this.position.x),
			Math.round(this.position.y),
		);
	}
}
