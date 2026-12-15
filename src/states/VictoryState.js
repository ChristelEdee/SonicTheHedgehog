import Input from "@lib/Input.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config/config.js";
import { ImageName, MusicName, StateName } from "@src/enums.js";

/** Shows the level-clear screen until the player returns to the title. */
export default class VictoryState extends State {
	timer = new Timer();
	isPromptVisible = true;

	/**
	 * @param {Record<string, never>} props Transition data.
	 */
	enter(props) {
		super.enter(props);
		this.game.sounds.play(MusicName.Victory);

		//Makes the prompt blink every 0.8 seconds.
		this.timer.every(0.8, () => {
			this.isPromptVisible = !this.isPromptVisible;
		});
	}

	/** Stops the victory music when leaving the screen. */
	exit() {
		this.game.sounds.stop(MusicName.Victory);
		super.exit();
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 */
	update(_dt) {
		this.timer.update(_dt);

		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 */
	render(context) {
		this.game.images.render(ImageName.TitleScreenBackground, 0, 0);
		context.save();
		context.fillStyle = "rgba(5, 15, 47, 0.72)";
		context.fillRect(0, CANVAS_HEIGHT / 2 - 42, CANVAS_WIDTH, 100);
		context.textAlign = "center";
		context.fillStyle = "#fff34c";
		context.font = "20px Joystix, monospace";
		context.fillText("YOU WIN!", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);

		context.font = "14px Joystix, monospace";
		context.fillText(
			"GREEN HILLS COMPLETED!",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2 + 27,
		);

		context.fillStyle = "#fff";
		context.font = "9px Joystix, monospace";

		if (this.isPromptVisible) {
			context.fillText(
				"[ ENTER ]  RETURN TO TITLE",
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT / 2 + 54,
			);
		}
		context.restore();
	}
}
