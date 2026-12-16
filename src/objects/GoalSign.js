import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { signSpritesConfig } from "@src/config/config.js";

/** Spins from Eggman's face to Sonic's after the player crosses the post. */
export default class GoalSign {
	isSpinning = false;
	settledTime = 0;

	/**
	 * @param {Graphic} sheet Common objects spritesheet.
	 * @param {number} x Left edge of the Tiled marker.
	 * @param {number} y Top edge of the Tiled marker.
	 */
	constructor(sheet, x, y) {
		const { eggmanSpin, sonicSpin } = Sprite.loadByConfig(
			sheet,
			signSpritesConfig,
		);
		this.centerX = x + eggmanSpin[0].width / 2;
		this.bottomY = y + eggmanSpin[0].height;
		this.eggman = new Animation(eggmanSpin, 0.045, 8);
		this.sonic = new Animation(sonicSpin, 0.045, 8);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {boolean} Whether the sign has finished spinning and settled.
	 */
	update(dt) {
		if (!this.eggman.isDone()) {
			this.eggman.update(dt);
		} else if (!this.sonic.isDone()) {
			this.sonic.update(dt);
		} else {
			this.settledTime += dt;
		}
		return this.settledTime >= 0.4;
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 */
	render(context) {
		const spin = this.eggman.isDone() ? this.sonic : this.eggman;
		const frame = this.sonic.isDone()
			? this.sonic.frames[0]
			: spin.getCurrentFrame();
		frame.render(
			context,
			this.centerX - frame.width / 2,
			this.bottomY - frame.height,
		);
	}
}
