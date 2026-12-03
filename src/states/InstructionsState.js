import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config/config.js";
import { ImageName, MusicName, StateName } from "@src/enums.js";
import Ring from "@src/objects/Ring.js";
import PlayState from "./PlayState.js";

const controls = [
	["A / D", "Move left / right"],
	["SPACE", "Jump"],
	["W", "Look up"],
	["S", "Duck"],
];

/**
 * Teaches the controls and the goal before the first game.
 */
export default class InstructionsState extends State {
	/**
	 * @returns {void}
	 */
	enter() {
		this.game.sounds.play(MusicName.InstructionsScreen);
	}

	/**
	 * @returns {void}
	 */
	exit() {
		this.game.sounds.stop(MusicName.InstructionsScreen);
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input, stateMachine } = this.game;
		if (input.isKeyPressed(Input.KEYS.ESCAPE)) {
			stateMachine.change(StateName.TitleScreen);
		} else if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.Play);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.game.images.render(ImageName.TitleScreenBackground, 0, 0);

		context.save();
		context.fillStyle = "rgba(5, 15, 47, 0.58)";
		context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
		context.textAlign = "left";
		context.textBaseline = "top";

		context.fillStyle = "#fff34c";
		context.font = "9px Joystix, monospace";
		context.fillText("GREEN HILL ZONE", 16, 13);
		context.fillStyle = "#fff";
		context.font = "22px Joystix, monospace";
		context.fillText("HOW TO PLAY", 16, 26);

		context.fillStyle = "#0c193c";
		context.fillRect(16, 58, 132, 120);
		context.fillRect(156, 58, CANVAS_WIDTH - 172, 120);
		context.fillRect(16, 186, CANVAS_WIDTH - 32, 65);

		context.fillStyle = "#58e5fa";
		context.fillRect(16, 58, 132, 2);
		context.fillRect(156, 58, CANVAS_WIDTH - 172, 2);
		context.fillStyle = "#fff34c";
		context.fillRect(16, 186, CANVAS_WIDTH - 32, 2);
		context.font = "10px Joystix, monospace";
		context.fillText("CONTROLS", 24, 66);
		context.fillText("RINGS & SURVIVAL", 164, 66);
		context.fillText("MONITORS & BOSS", 24, 194);

		controls.forEach(([key, action], index) => {
			const y = 83 + index * 18;
			context.fillStyle = "#263d6b";
			context.fillRect(24, y, 40, 14);
			context.fillStyle = "#fff";
			context.font = "8px Joystix, monospace";
			context.textAlign = "center";
			context.fillText(key, 44, y + 3);
			context.textAlign = "left";
			context.font = "9px sans-serif";
			context.fillText(action, 69, y + 2);
		});

		context.fillStyle = "#eaf3ff";
		context.font = "8px sans-serif";
		context.fillText("Hold A or D to build up to a run.", 24, 159);
		context.fillText("Avoid spikes and fireballs. Jump onto Badniks", 164, 83);
		context.fillText("to defeat them.", 164, 96);
		context.fillText("Collect rings. A hit scatters them.", 164, 109);
		context.fillText(
			`${Ring.SCATTER_LIFESPAN} seconds to pick them back up.`,
			164,
			122,
		);
		context.fillText("A hit with zero rings costs a life.", 164, 135);
		context.fillText(
			`${PlayState.TIME_LIMIT} seconds. Time out costs a life.`,
			164,
			148,
		);
		context.fillText("Lose your last life and it's Game Over.", 164, 161);

		context.fillText(
			"Jump on monitors for 10 rings, an extra life, or temporary invincibility.",
			24,
			209,
		);
		context.fillText(
			"To beat Eggman, land six jumps on his flying machine.",
			24,
			222,
		);
		context.fillText("Dodge the swinging wrecking ball between hits.", 24, 235);

		context.fillStyle = "#0c193c";
		context.fillRect(0, 259, CANVAS_WIDTH, CANVAS_HEIGHT - 259);
		context.font = "9px Joystix, monospace";
		context.fillStyle = "#fff";
		context.fillText("ESC  TITLE", 16, 269);
		context.textAlign = "right";
		context.fillStyle = "#fff34c";
		context.fillText("ENTER  PLAY", CANVAS_WIDTH - 16, 269);
		context.restore();
	}
}
