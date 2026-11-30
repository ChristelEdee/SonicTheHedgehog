import Input from "@lib/Input.js";
import { PlayerStateName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

/** Moving along the ground while A or D is held, or slowing to a stop. */
export default class PlayerWalkingState extends PlayerState {
	/**
	 * @returns {void}
	 */
	enter() {
		this.player.isOnGround = true;
		this.animation = this.player.getAnimation("walk");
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

		this.handleHorizontalMovement(dt);
		super.update(dt);
		this.checkTransitions();
	}

	/**
	 * @returns {void}
	 */
	handleInput() {
		if (this.game.input.isKeyPressed(Input.KEYS.SPACE)) {
			this.player.stateMachine.change(PlayerStateName.Jumping);
		}
	}

	/**
	 * @returns {void}
	 */
	checkTransitions() {
		// if (!this.player.isOnGround) {
		// 	this.player.stateMachine.change(PlayerStateName.Falling);
		// 	return;
		// }

		// Stopped and not pushing; pushing into a wall keeps the walk cycle.
		if (this.player.velocity.x === 0 && this.getInputDirection() === 0) {
			this.player.stateMachine.change(PlayerStateName.Idling);
		}
	}
}
