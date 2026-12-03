import Animation from "@lib/Animation.js";
import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	titleScreenSpriteConfig,
} from "@src/config/config.js";
import { ImageName, SpriteSheetsName, StateName } from "@src/enums.js";

/**
 * Shows the animated title until the player starts the game or opens the instructions.
 *
 * @extends {State<unknown>}
 */
export default class TitleScreenState extends State {
	/** @type {Animation<Sprite> | undefined} */
	intro;

	/** @type {Animation<Sprite> | undefined} */
	fingerWag;

	get activeAnimation() {
		return this.intro?.isDone() ? this.fingerWag : this.intro;
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		const sheet = this.game.images.get(SpriteSheetsName.TitleScreen);
		const { foreground } = Sprite.loadByConfig(sheet, titleScreenSpriteConfig);

		this.intro = new Animation(foreground.slice(0, -3), 0.08, 1);
		this.fingerWag = new Animation(foreground.slice(-3), 0.12);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { input, stateMachine } = this.game;

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.Play);
		} else if (input.isKeyPressed(Input.KEYS.I)) {
			stateMachine.change(StateName.Instructions);
		} else {
			this.activeAnimation?.update(dt);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.game.images.render(ImageName.TitleScreenBackground, 0, 0);

		const frame = this.activeAnimation?.getCurrentFrame();
		if (!frame) {
			return;
		}
		const frameY = (CANVAS_HEIGHT - frame.height) / 2;
		frame.render(context, (CANVAS_WIDTH - frame.width) / 2, frameY);

		context.save();
		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = "12px sans-serif";
		context.fillText(
			"Enter to play · I for instructions",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 16,
		);
		context.restore();
	}
}
