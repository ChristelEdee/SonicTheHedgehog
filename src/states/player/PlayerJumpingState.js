import {
	getLaunchVelocity,
	PlayerSettings,
} from "@src/config/PlayerSettings.js";
import { SoundName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

/** Rising after a jump, until the player starts to fall. */
export default class PlayerJumpingState extends PlayerState {
	/**
	 * @returns {void}
	 */
	enter() {
		this.player.velocity.y = getLaunchVelocity(PlayerSettings.jumpHeight);
		this.game.sounds.play(SoundName.Jump);

		this.animation = this.player.getAnimation("jump");
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.handleHorizontalMovement(dt);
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
		// } else if (this.player.velocity.y >= 0) {
		// 	this.player.stateMachine.change(PlayerStateName.Falling);
		// }
	}
}
