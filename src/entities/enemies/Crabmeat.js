import Animation from "@lib/Animation.js";
import Enemy from "./Enemy.js";

/** Patrols, then briefly stops to fire from both claws. */
export default class Crabmeat extends Enemy {
	static SPEED = 60;
	patrolTime = 2.5;
	attackTime = 0;

	/**
	 * @param {number} x
	 * @param {number} y
	 * @param {readonly Sprite[]} frames Crabmeat sprite frames.
	 * @param {TileMap} map Level the crabmeat walks through.
	 * @param {Sprite} fireballSprite Projectile sprite.
	 */
	constructor(x, y, frames, map, fireballSprite) {
		super(x, y, frames[0].width, frames[0].height, frames.slice(0, 2));
		this.map = map;
		this.fireballSprite = fireballSprite;
		this.walkAnimation = this.animation;
		this.attackAnimation = new Animation(frames.slice(2));
		this.velocity.x = -Crabmeat.SPEED;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		if (this.isDefeated) {
			return;
		}

		if (this.patrolTime > 0) {
			super.update(dt);
			this.patrol(dt, this.map);
			this.patrolTime -= dt;
			if (this.patrolTime <= 0) {
				this.animation = this.attackAnimation;
				this.attackAnimation.setCurrentFrame(0);
			}
			return;
		}

		const previousTime = this.attackTime;
		this.attackTime += dt;
		if (previousTime < 0.5 && this.attackTime >= 0.5) {
			const y = this.position.y + 4;
			this.map.spawnFireball(this.position.x, y, -1, this.fireballSprite);
			this.map.spawnFireball(
				this.position.x + this.dimensions.x,
				y,
				1,
				this.fireballSprite,
			);
		}
		this.attackAnimation.setCurrentFrame(
			Math.min(2, Math.floor(this.attackTime * 4)),
		);
		if (this.attackTime >= 1) {
			this.attackTime = 0;
			this.patrolTime = 2.5;
			this.animation = this.walkAnimation;
		}
	}
}
