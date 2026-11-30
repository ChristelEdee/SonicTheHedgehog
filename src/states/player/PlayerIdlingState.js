import Input from "@lib/Input.js";
import { PlayerStateName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

/** Standing still in the idle, look-up, or duck pose. */
export default class PlayerIdlingState extends PlayerState {
	/**
	 * @param {GameServices} game Game services.
	 * @param {Player} player State owner.
	 * @param {"idle" | "lookup" | "duck"} [pose="idle"] Animation to show.
	 */
	constructor(game, player, pose = "idle") {
		super(game, player);
		this.pose = pose;
	}

	/**
	 * @returns {void}
	 */
	enter() {
		this.player.velocity.x = 0;
		this.player.velocity.y = 0;
		this.player.isOnGround = true;
		this.animation = this.player.getAnimation(this.pose);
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

		if (this.getInputDirection() !== 0) {
			this.player.stateMachine.change(PlayerStateName.Walking);
			return;
		}

		let nextState = PlayerStateName.Idling;
		if (this.player.isOnGround) {
			if (input.isKeyHeld(Input.KEYS.S)) {
				nextState = PlayerStateName.Ducking;
			} else if (input.isKeyHeld(Input.KEYS.W)) {
				nextState = PlayerStateName.LookingUp;
			}
		}

		const machine = this.player.stateMachine;
		if (machine.states.get(nextState) !== this) {
			machine.change(nextState);
		}
	}
}
