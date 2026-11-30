import Input from "@lib/Input.js";
import { PlayerStateName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

/** Standing still on the ground. */
export default class PlayerIdlingState extends PlayerState {
	/**
	 * @returns {void}
	 */
	enter() {
		this.player.velocity.x = 0;
		this.player.velocity.y = 0;
		this.player.isOnGround = true;
		this.animation = this.player.getAnimation("idle");
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.handleInput();

		if (!this.isActive) {
			return;
		}

		super.update(dt);
	}

	/**
	 * @returns {void}
	 */
	handleInput() {
		const input = this.game.input;

		if (input.isKeyPressed(Input.KEYS.SPACE)) {
			this.player.stateMachine.change(PlayerStateName.Jumping);
			return;
		}

		if (input.isKeyHeld(Input.KEYS.A) || input.isKeyHeld(Input.KEYS.D)) {
			this.player.stateMachine.change(PlayerStateName.Walking);
		}
	}
}
