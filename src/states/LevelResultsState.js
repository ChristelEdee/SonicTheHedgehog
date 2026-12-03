import Input from "@lib/Input.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config/config.js";
import { ImageName, MusicName, StateName } from "@src/enums.js";

const POINTS_PER_RING = 100;
const POINTS_PER_SECOND = 50;

/**
 * Shows the score breakdown for the completed level.
 * @extends {State<{ score: number, rings: number, secondsLeft: number }>}
 */
export default class LevelResultsState extends State {
	timer = new Timer();
	isPromptVisible = true;

	/** @param {{ score: number, rings: number, secondsLeft: number }} props Final level stats. */
	enter(props) {
		super.enter(props);
		this.isPromptVisible = true;

		//Makes the prompt blink every 0.8 seconds.
		this.timer.every(0.8, () => {
			this.isPromptVisible = !this.isPromptVisible;
		});
	}

	/** Stops the clear jingle if the player continues before it ends. */
	exit() {
		this.timer.cancelAll();
		this.game.sounds.stop(MusicName.ZoneClear);
		super.exit();
	}

	/** @param {number} _dt Elapsed seconds. */
	update(_dt) {
		this.timer.update(_dt);

		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.Victory);
		}
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		const { score, rings, secondsLeft } = this.activeProps;
		const ringBonus = rings * POINTS_PER_RING;
		const timeBonus = secondsLeft * POINTS_PER_SECOND;
		const centerX = CANVAS_WIDTH / 2;
		const panelLeft = centerX - 140;
		const panelRight = centerX + 140;
		const panelTop = (CANVAS_HEIGHT - 196) / 2;

		this.game.images.render(ImageName.TitleScreenBackground, 0, 0);
		context.save();
		context.fillStyle = "#0c193c";
		context.fillRect(panelLeft, panelTop, 280, 196);
		context.fillStyle = "#58e5fa";
		context.fillRect(panelLeft, panelTop, 280, 2);

		context.textAlign = "center";
		context.fillStyle = "#fff34c";
		context.font = "18px Joystix, monospace";
		context.fillText("GREEN HILL CLEAR", centerX, panelTop + 34);

		const rows = [
			["SCORE", score],
			[`RING BONUS (${rings})`, ringBonus],
			[`TIME BONUS (${secondsLeft}s)`, timeBonus],
			["FINAL SCORE", score + ringBonus + timeBonus],
		];
		rows.forEach(([label, points], index) => {
			const total = index === rows.length - 1;
			const y = panelTop + 68 + index * 26;
			context.font = `${total ? 15 : 11}px Joystix, monospace`;
			context.fillStyle = total ? "#fff34c" : "#fff";
			context.textAlign = "left";
			context.fillText(String(label), panelLeft + 16, y);
			context.textAlign = "right";
			context.fillText(String(points), panelRight - 16, y);
		});

		context.textAlign = "center";
		context.fillStyle = "#fff";
		context.font = "9px Joystix, monospace";

		if (this.isPromptVisible)
			context.fillText("[ ENTER ]  CONTINUE", centerX, panelTop + 179);

		context.restore();
	}
}
