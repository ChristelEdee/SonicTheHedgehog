import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config/config.js";
import { ImageName, MusicName, StateName } from "@src/enums.js";

/** Shows the level-clear screen until the player returns to the title. */
export default class VictoryState extends State {
	/**
	 * @param {Record<string, never>} props Transition data.
	 */
	enter(props) {
		super.enter(props);
		this.game.sounds.play(MusicName.Victory);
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
		context.fillRect(0, CANVAS_HEIGHT / 2 - 42, CANVAS_WIDTH, 84);
		context.textAlign = "center";
		context.fillStyle = "#fff34c";
		context.font = "20px Joystix, monospace";
		context.fillText(
			"Eggman Boss coming soon...",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2,
		);
		context.fillStyle = "#fff";
		context.font = "9px Joystix, monospace";
		context.fillText(
			"[ ENTER ]  RETURN TO TITLE",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2 + 22,
		);
		context.restore();
	}
}
