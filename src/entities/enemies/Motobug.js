import Enemy from "./Enemy.js";

/** A Badnik that patrols a short stretch of ground. */
export default class Motobug extends Enemy {
	static SPEED = 50;
	static PATROL_RADIUS = 64;

	/**
	 * @param {number} x
	 * @param {number} y
	 * @param {readonly Sprite[]} frames Motobug sprite frames.
	 * @param {TileMap} map Level the motobug rolls through.
	 */
	constructor(x, y, frames, map) {
		super(x, y, frames[0].width, frames[0].height, frames);
		this.map = map;
		this.spawnX = x;
		this.velocity.x = -Motobug.SPEED;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		if (this.isDefeated) {
			return;
		}
		super.update(dt);

		const { position, dimensions, velocity, map } = this;
		const nextX = position.x + velocity.x * dt;
		const feet = position.y + dimensions.y;
		const center = nextX + dimensions.x / 2;
		const ahead = center + (Math.sign(velocity.x) * map.tileWidth) / 2;
		const floor = this.findGround(center, feet);
		if (
			nextX < 0 ||
			nextX + dimensions.x > map.width * map.tileWidth ||
			Math.abs(nextX - this.spawnX) > Motobug.PATROL_RADIUS ||
			floor === null ||
			this.findGround(ahead, floor) === null
		) {
			velocity.x = -velocity.x;
			this.flipDirection = velocity.x > 0;
			return;
		}
		position.x = nextX;
		position.y = floor - dimensions.y;
	}

	/**
	 * @param {number} x World X of the ground probe.
	 * @param {number} feet Current foot height.
	 * @returns {number | null} Nearby surface, if any.
	 */
	findGround(x, feet) {
		const { map } = this;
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

	/**
	 * Decides whether the player stomped the motobug or got hurt by it.
	 *
	 * @param {Player} player Sonic touching the Motobug.
	 * @returns {boolean} Whether the Motobug was defeated.
	 */
	onCollideWithPlayer(player) {
		// A stomp is a falling player whose feet were above the motobug last
		// frame. Comparing against last frame works at any fall speed, unlike
		// checking how deep the feet are now.
		const isStomp =
			player.velocity.y > 0 && player.previousBottom <= this.getHitbox().y;

		if (isStomp) {
			return this.takeDamage();
		}
		player.hurt();
		return false;
	}
}
