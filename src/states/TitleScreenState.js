import Animation from "@lib/Animation.js";
import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	titleScreenSpriteConfig,
} from "@src/config/config.js";
import {
	ImageName,
	MusicName,
	SpriteSheetsName,
	StateName,
} from "@src/enums.js";

const menuOptions = [
	{ label: "START", state: StateName.Play },
	{ label: "INSTRUCTIONS", state: StateName.Instructions },
];

/**
 * Shows the animated title until the player starts the game or opens the instructions.
 *
 * @extends {State<unknown>}
 */
export default class TitleScreenState extends State {
	selectedOption = 0;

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
		this.selectedOption = 0;
		this.game.sounds.play(MusicName.TitleScreen);

		const sheet = this.game.images.get(SpriteSheetsName.TitleScreen);
		const { foreground } = Sprite.loadByConfig(sheet, titleScreenSpriteConfig);

		this.intro = new Animation(foreground.slice(0, -3), 0.06, 1);
		this.fingerWag = new Animation(foreground.slice(-3), 0.45);
	}

	/**
	 * Stops the Title screen music.
	 */
	exit() {
		this.game.sounds.stop(MusicName.TitleScreen);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { input, stateMachine } = this.game;
		if (input.isKeyPressed(Input.KEYS.W)) {
			this.selectedOption = 0;
		} else if (input.isKeyPressed(Input.KEYS.S)) {
			this.selectedOption = 1;
		}

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(menuOptions[this.selectedOption].state);
			return;
		}

		this.activeAnimation?.update(dt);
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
		context.textAlign = "center";
		context.font = "14px Joystix, monospace";
		context.shadowColor = "#161025";
		context.shadowOffsetX = 3;
		context.shadowOffsetY = 3;

		menuOptions.forEach(({ label }, index) => {
			const selected = index === this.selectedOption;
			context.fillStyle = selected ? "#fff34c" : "#fff";
			context.fillText(
				selected ? `> ${label} <` : label,
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 55 + index * 20,
			);
		});

		context.fillStyle = "#fff";
		context.font = "8px Joystix, monospace";
		context.fillText(
			"[ W / S ]   SELECT    [ ENTER ]  CONFIRM",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 14,
		);
		context.restore();
	}
}
