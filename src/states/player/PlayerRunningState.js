import PlayerWalkingState from "./PlayerWalkingState.js";

/** Uses the same ground movement as walking with the running animation. */
export default class PlayerRunningState extends PlayerWalkingState {
	/**
	 * @returns {void}
	 */
	enter() {
		this.animation = this.player.getAnimation("run");
	}
}
