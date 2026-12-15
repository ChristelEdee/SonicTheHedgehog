import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { MusicName, StateName } from "@src/enums.js";

const menuOptions = ["RESUME", "RESTART", "QUIT"];

/**
 * Draws a menu over the frozen gameplay state.
 * @extends {State<{ restartState: string, restartProps?: unknown }>}
 */
export default class PauseState extends State {
	selectedOption = 0;

	/**Verifies if the player is allowed to restart the level or not.
	 * Should not be able to restart when in the Boss state.
	 **/
	get canRestart() {
		return this.activeProps.restartState !== StateName.Boss;
	}

	/** @param {{ restartState: string, restartProps?: unknown }} props Level to restart. */
	enter(props) {
		super.enter(props);
		this.selectedOption = 0;
		this.game.sounds.setPaused(true);
	}

	/** Restores the audio clock when the overlay closes. */
	exit() {
		this.game.sounds.setPaused(false);
		super.exit();
	}

	/** Handles pause shortcuts and menu selection. */
	update() {
		const { input, stateMachine } = this.game;
		if (input.isKeyPressed(Input.KEYS.P, false)) {
			stateMachine.resume();
			return;
		}

		if (input.isKeyPressed(Input.KEYS.W)) {
			this.moveSelection(-1);
		} else if (input.isKeyPressed(Input.KEYS.S)) {
			this.moveSelection(1);
		}

		if (
			!input.isKeyPressed(Input.KEYS.ENTER) ||
			(this.selectedOption === 1 && !this.canRestart)
		) {
			return;
		}
		if (this.selectedOption === 0) {
			stateMachine.resume();
			return;
		}

		const { restartState, restartProps } = this.activeProps;

		// A restart or quit abandons any gameplay jingle or power-up music.
		this.game.sounds.stop(MusicName.ZoneClear);
		this.game.sounds.stop(MusicName.Invincibile);
		if (this.selectedOption === 1) {
			stateMachine.change(restartState, restartProps);
		} else {
			stateMachine.change(StateName.TitleScreen);
		}
	}

	/** @param {number} direction One step up (-1) or down (1). */
	moveSelection(direction) {
		const count = menuOptions.length;
		do {
			this.selectedOption = (this.selectedOption + count + direction) % count;
		} while (this.selectedOption === 1 && !this.canRestart);
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		this.game.stateMachine.suspendedState?.render(context);
		const { width, height } = this.game.canvas;
		const centerX = width / 2;
		const top = (height - 156) / 2;

		context.save();
		context.fillStyle = "#000d";
		context.fillRect(centerX - 96, top, 192, 156);
		context.textAlign = "center";
		context.textBaseline = "middle";
		context.font = "22px Joystix, monospace";
		context.fillStyle = "#fff";
		context.fillText("PAUSE", centerX, top + 26);

		context.font = "13px Joystix, monospace";
		menuOptions.forEach((label, index) => {
			const selected = index === this.selectedOption;
			const disabled = index === 1 && !this.canRestart;
			context.fillStyle = disabled ? "#888" : selected ? "#fff34c" : "#fff";
			context.fillText(
				selected ? `> ${label} <` : label,
				centerX,
				top + 56 + index * 23,
			);
		});

		context.font = "8px Joystix, monospace";
		context.fillStyle = "#ccc";
		context.fillText("W / S  SELECT   ENTER  CONFIRM", centerX, top + 135);
		context.restore();
	}
}
