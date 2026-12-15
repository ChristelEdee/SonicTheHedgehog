import Sprite from "@lib/Sprite.js";
import { sonicCelebrationSpriteConfig } from "@src/config/config.js";
import { CharacterName, MusicName } from "@src/enums.js";

const INTRO_DELAY = 1;
const POSE_HOLD = 1;
const SILENT_CLEAR_DURATION = 3;
const DANCE_FRAME_TIME = 0.12;
const SPIN_FRAMES = [2, 3, 4, 5, 6, 5, 4, 3];
const DANCE_SEQUENCE = [0, 1, ...SPIN_FRAMES, ...SPIN_FRAMES, 1, 0];

/** Plays Sonic's dance and final pose after the Eggmobile leaves. */
export default class BossCelebration {
	delay = INTRO_DELAY;
	danceTime = 0;
	poseTime = 0;
	fallSpeed = 0;
	musicEnded = false;
	/** @type {AudioBufferSourceNode | null} */
	music = null;
	musicStart = 0;

	/**
	 * @param {GameServices} game Game services.
	 * @param {Player} player Sonic in the boss arena.
	 */
	constructor(game, player) {
		this.game = game;
		this.player = player;
		const { breakdance, celebration } = Sprite.loadByConfig(
			game.images.get(CharacterName.Sonic),
			sonicCelebrationSpriteConfig,
		);
		this.danceFrames = breakdance;
		this.poseFrames = celebration;

		const { map, position, dimensions } = player;
		const feet = position.y + dimensions.y;
		const centerX = position.x + dimensions.x / 2;
		this.landingY = position.y;
		for (let row = Math.floor(feet / map.tileHeight); row < map.height; row++) {
			const floor = map.getFloorAt(centerX, row);
			if (floor !== null && floor >= feet) {
				this.landingY = floor - dimensions.y;
				break;
			}
		}
	}

	/** Starts the music and tracks when it ends. */
	startDance() {
		this.music = this.game.sounds.play(MusicName.ZoneClear);
		if (this.music) {
			this.musicStart = this.music.context.currentTime;
			this.music.addEventListener(
				"ended",
				() => {
					this.musicEnded = true;
				},
				{ once: true },
			);
		}
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {boolean} Whether the final pose has been held long enough.
	 */
	update(dt) {
		if (this.delay > 0) {
			this.fallSpeed += 1200 * dt;
			this.player.position.y = Math.min(
				this.landingY,
				this.player.position.y + this.fallSpeed * dt,
			);
			this.delay = Math.max(0, this.delay - dt);
			if (this.delay === 0) {
				this.startDance();
			}
			return false;
		}

		this.danceTime = this.music
			? this.music.context.currentTime - this.musicStart
			: this.danceTime + dt;
		if (
			this.music ? this.musicEnded : this.danceTime >= SILENT_CLEAR_DURATION
		) {
			this.poseTime += dt;
		}
		return this.poseTime >= POSE_HOLD;
	}

	/** @returns {Sprite} The frame for the current point in the celebration. */
	getFrame() {
		const frameIndex = Math.floor(this.danceTime / DANCE_FRAME_TIME);
		if (frameIndex < DANCE_SEQUENCE.length) {
			return this.danceFrames[DANCE_SEQUENCE[frameIndex]];
		}
		const poseElapsed =
			this.danceTime - DANCE_SEQUENCE.length * DANCE_FRAME_TIME;
		return this.poseFrames[poseElapsed < 0.15 ? 0 : 1];
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		if (this.delay > 0) {
			this.player.render(context);
			return;
		}

		const frame = this.getFrame();
		const { position, dimensions } = this.player;
		frame.render(
			context,
			Math.round(position.x + (dimensions.x - frame.width) / 2),
			Math.round(position.y + dimensions.y - frame.height),
		);
	}
}
