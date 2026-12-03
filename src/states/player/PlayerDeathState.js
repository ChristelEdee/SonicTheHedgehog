import { getLaunchVelocity } from "@src/config/PlayerSettings.js";
import { MusicName, SoundName, StateName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";

/** Plays Sonic's death pose and lets him fall through the level. */
export default class PlayerDeathState extends PlayerState {
	/** @returns {void} */
	enter() {
		this.game.sounds.stop(MusicName.GreenHillZone);
		this.game.sounds.play(SoundName.Death);

		this.player.isOnGround = false;
		this.player.downhillTarget = null;
		this.player.velocity.x = 0;
		this.player.velocity.y = getLaunchVelocity(1.5);
		this.animation = this.player.getAnimation("death");
		this.animation.refresh();

		if (this.player.map.lifeCount > 0) this.player.map.lifeCount -= 1;
		else {
			this.game.sounds.stop(MusicName.GreenHillZone);
			this.game.sounds.stop(MusicName.Invincibile);
			this.game.stateMachine.change(StateName.GameOver);
		}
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
