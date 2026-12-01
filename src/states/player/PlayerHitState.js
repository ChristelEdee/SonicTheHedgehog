import {
	getLaunchVelocity,
	PlayerSettings,
} from "@src/config/PlayerSettings.js";
import { SoundName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

/** Applies knockback and returns control when Sonic lands. */
export default class PlayerHitState extends PlayerState {
	/** @returns {void} */
	enter() {
		this.player.isOnGround = false;
		this.player.downhillTarget = null;
		this.player.invincibleTime = 3;

		//Sonic gets a little knockback when he's hurt and loses all of his rings:
		this.player.velocity.x = getLaunchVelocity(PlayerSettings.hitJumpDistance);
		this.player.velocity.y = getLaunchVelocity(PlayerSettings.hitJumpHeight);

		if (this.player.map.ringCount > 0) {
			this.player.map.scatterRings(
				this.player.position.x,
				this.player.position.y,
			);
			this.game.sounds.play(SoundName.RingLoss);
		}

		this.animation = this.player.getAnimation("hit");
		this.animation.refresh();
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		this.checkTransitions();
	}

	/**
	 * @returns {void}
	 */
	checkTransitions() {
		if (this.player.isOnGround) {
			this.changeToGroundState();
		}
	}
}
