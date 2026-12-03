import Animation from "@lib/Animation.js";
import { isAABBCollision } from "@lib/Collision.js";
import { SoundName } from "@src/enums.js";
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
	 * @param {Player} player
	 * @returns {boolean} Whether this hit defeated the enemy.
	 */
	takeDamage(player) {
		if (this.isDefeated) {
			return false;
		}

		this.isDefeated = true;
		player.map.score += 500; //Killing an enemy is worth 500 points
		return true;
	}

	/**
	 * Resolves a stomp, powered-up contact, or damage to Sonic.
	 *
	 * @param {Player} player Sonic touching the enemy.
	 * @returns {boolean} Whether the enemy was defeated.
	 */
	onCollideWithPlayer(player) {
		// A stomp is a falling player whose feet were above the enemy last
		// frame. Comparing against last frame works at any fall speed, unlike
		// checking how deep the feet are now.
		const isStomp =
			player.velocity.y > 0 && player.previousBottom <= this.getHitbox().y;

		if (player.isInvincible || isStomp) {
			if (!this.takeDamage(player)) {
				return false;
			}
			player.map.services.sounds.play(SoundName.BadnikDeath);
			return true;
		}
		player.hurt();
		return false;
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

	/**
	 * Moves along the ground, turning at a ledge or obstacle.
	 * @param {number} dt Elapsed seconds.
	 * @param {TileMap} map The level.
	 */
	patrol(dt, map) {
		const { position, dimensions, velocity } = this;
		const nextX = position.x + velocity.x * dt;
		const feet = position.y + dimensions.y;
		const center = nextX + dimensions.x / 2;
		const ahead = center + (Math.sign(velocity.x) * map.tileWidth) / 2;
		const floor = this.findGround(map, center, feet);
		const aheadFloor =
			floor === null ? null : this.findGround(map, ahead, floor);
		if (
			nextX < 0 ||
			nextX + dimensions.x > map.width * map.tileWidth ||
			floor === null ||
			aheadFloor === null ||
			map.solidObjects.some((object) =>
				isAABBCollision(object, {
					x: nextX,
					y: floor - dimensions.y,
					width: dimensions.x,
					height: dimensions.y,
				}),
			)
		) {
			velocity.x = -velocity.x;
			this.flipDirection = velocity.x > 0;
			return;
		}
		position.x = nextX;
		position.y = floor - dimensions.y;
	}

	/**
	 * @param {TileMap} map The level.
	 * @param {number} x World X of the ground probe.
	 * @param {number} feet Current foot height.
	 * @returns {number | null} Nearby surface, if any.
	 */
	findGround(map, x, feet) {
		const reach = map.tileHeight / 2;
		for (
			let row = Math.floor((feet - reach) / map.tileHeight);
			row <= Math.floor((feet + reach) / map.tileHeight);
			row++
		) {
			const floor = map.getFloorAt(x, row);
			if (floor !== null && Math.abs(floor - feet) <= reach) {
				return floor;
			}
		}
		return null;
	}
}
