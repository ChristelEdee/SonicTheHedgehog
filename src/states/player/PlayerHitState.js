import {
	getLaunchVelocity,
	PlayerSettings,
} from "@src/config/PlayerSettings.js";
import { SoundName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

export default class PlayerHitState extends PlayerState {
	enter() {
		this.player.velocity.x = getLaunchVelocity(PlayerSettings.hitJumpDistance);
		this.player.velocity.y = getLaunchVelocity(PlayerSettings.hitJumpHeight);
		this.game.sounds.play(SoundName.RingLoss);
		this.animation = this.player.getAnimation("hit");
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.handleHorizontalMovement(dt);
		super.update(dt);

		if (this.animation?.isDone()) {
			this.player.invincibleTime = 2;
		}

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
