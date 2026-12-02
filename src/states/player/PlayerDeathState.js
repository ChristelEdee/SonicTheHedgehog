import PlayerState from "./PlayerState.js";

/** Plays Sonic's death pose and lets him fall through the level. */
export default class PlayerDeathState extends PlayerState {
	/** @returns {void} */
	enter() {
		this.player.isOnGround = false;
		this.player.downhillTarget = null;
		this.player.velocity.x = 0;
		this.player.velocity.y = 0;
		this.animation = this.player.getAnimation("death");
		this.animation.refresh();
	}

	/**
	 * Bypasses terrain and object collisions during the death fall.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updatePosition(dt) {
		this.player.position.y += this.player.velocity.y * dt;
	}
}
