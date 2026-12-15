import State from "@lib/State.js";
import { EggmanStateName, SoundName } from "@src/enums.js";

const EXPLOSION_FRAME_TIME = 0.1;
const EXPLOSION_INTERVAL = 0.5;
const EXPLOSION_POSITIONS = [0.15, 0.4, 0.65, 1];

/** Holds Eggman in place while the wrecking ball assembly breaks apart. */
export default class BossDefeatedState extends State {
	elapsed = 0;
	explosionsStarted = 0;

	/**
	 * @param {GameServices} services Game services.
	 * @param {import("@src/entities/enemies/Eggman.js").default} eggman Defeated boss.
	 */
	constructor(services, eggman) {
		super(services);
		this.eggman = eggman;
	}

	/** Starts the first explosion immediately. */
	enter() {
		this.elapsed = 0;
		this.explosionsStarted = 1;
		this.game.sounds.play(SoundName.EggmanHit);
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		this.elapsed += dt;
		while (
			this.explosionsStarted < EXPLOSION_POSITIONS.length &&
			this.elapsed >= this.explosionsStarted * EXPLOSION_INTERVAL
		) {
			this.game.sounds.play(SoundName.EggmanHit);
			this.explosionsStarted++;
		}

		const lastExplosion = (EXPLOSION_POSITIONS.length - 1) * EXPLOSION_INTERVAL;
		const burstDuration =
			this.eggman.explosionFrames.length * EXPLOSION_FRAME_TIME;
		if (this.elapsed >= lastExplosion + burstDuration) {
			this.eggman.ballExtension = 0;
			this.eggman.stateMachine.change(EggmanStateName.Leaving);
		}
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		const burst = Math.floor(this.elapsed / EXPLOSION_INTERVAL);
		const frameIndex = Math.floor(
			(this.elapsed % EXPLOSION_INTERVAL) / EXPLOSION_FRAME_TIME,
		);
		const frame = this.eggman.explosionFrames[frameIndex];
		if (!frame || burst >= EXPLOSION_POSITIONS.length) {
			return;
		}

		const { ballMount, ballOffsetY, wreckingBall, ballAngle } = this.eggman;
		const distance =
			Math.max(0, ballOffsetY + wreckingBall.height / 2) *
			EXPLOSION_POSITIONS[burst];
		const x = ballMount.x - Math.sin(ballAngle) * distance;
		const y = ballMount.y + Math.cos(ballAngle) * distance;
		frame.render(
			context,
			Math.round(x - frame.width / 2),
			Math.round(y - frame.height / 2),
		);
	}
}
