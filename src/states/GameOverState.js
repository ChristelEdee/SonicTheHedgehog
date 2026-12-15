import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	gameOverSpriteConfig,
} from "@src/config/config.js";
import { MusicName, SpriteSheetsName, StateName } from "@src/enums.js";

const SLIDE_DURATION = 5;
const WORD_SCALE = 2;
const WORD_GAP = 16;

/**
 * Shows the end of the game until the player returns to the title.
 *
 * @extends {State<unknown>}
 */
export default class GameOverState extends State {
	timer = new Timer();
	isPromptVisible = true;
	slideElapsed = 0;

	/**
	 * @returns {void}
	 */
	enter() {
		this.slideElapsed = 0;
		const sheet = this.game.images.get(SpriteSheetsName.CommonObjects);
		this.words = Sprite.loadByConfig(sheet, gameOverSpriteConfig);
		this.game.sounds.play(MusicName.GameOver);

		this.isPromptVisible = true;
		//Makes the prompt blink every 0.9 seconds.
		this.timer.every(0.9, () => {
			this.isPromptVisible = !this.isPromptVisible;
		});
	}

	/**
	 * @returns {void}
	 */
	exit() {
		this.timer.cancelAll();
		this.game.sounds.stop(MusicName.GameOver);
		super.exit();
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.timer.update(dt);
		this.slideElapsed = Math.min(SLIDE_DURATION, this.slideElapsed + dt);
		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.fillStyle = "#000";
		context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
		if (this.words) {
			const game = this.words.game[0];
			const over = this.words.over[0];
			const gameWidth = game.width * WORD_SCALE;
			const overWidth = over.width * WORD_SCALE;
			const targetX = (CANVAS_WIDTH - gameWidth - WORD_GAP - overWidth) / 2;
			const overTargetX = targetX + gameWidth + WORD_GAP;
			const progress = this.slideElapsed / SLIDE_DURATION;
			const eased = progress * progress * (3 - 2 * progress);
			const y = (CANVAS_HEIGHT - game.height * WORD_SCALE) / 2;
			game.render(
				context,
				Math.round(-gameWidth + (targetX + gameWidth) * eased),
				y,
				WORD_SCALE,
			);
			over.render(
				context,
				Math.round(CANVAS_WIDTH + (overTargetX - CANVAS_WIDTH) * eased),
				y,
				WORD_SCALE,
			);
		}

		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = "16px Joystix, monospace";

		if (this.isPromptVisible)
			context.fillText(
				"[ ENTER ]  RETURN TO TITLE",
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 40,
			);

		context.restore();
	}
}
