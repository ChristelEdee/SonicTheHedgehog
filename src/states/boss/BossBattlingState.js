import State from "@lib/State.js";

const FLIGHT_SPEED = 76;
const CLIMB_HEIGHT = 20;
const DIP_DEPTH = 8;
const SWING_DURATION = 5.2;
const SWING_AMPLITUDE = (68 * Math.PI) / 180;

/** Flies Eggman between points on opposite sides of the arena. */
export default class BossBattlingState extends State {
	elapsed = 0;
	duration = 0;
	swingTime = 0;

	/**
	 * @param {GameServices} services Game services.
	 * @param {import("@src/entities/enemies/Eggman.js").default} eggman Boss to move.
	 */
	constructor(services, eggman) {
		super(services);
		this.eggman = eggman;
		this.travelWidth =
			eggman.arena.width * eggman.arena.tileWidth - eggman.dimensions.x;
		this.hoverY = eggman.position.y;
		this.startX = eggman.position.x;
		this.startY = this.hoverY;
		this.targetX = this.startX;
		this.targetY = this.startY;
	}

	/** Begins the first pass in the direction Eggman entered. */
	enter() {
		this.swingTime = 0;
		this.eggman.ballAngle = 0;
		this.startPass(this.eggman.facingRight);
	}

	/**
	 * Chooses a turnaround point and alternates between a climb and a dip.
	 * @param {boolean} right Whether this pass goes right.
	 */
	startPass(right) {
		const { position } = this.eggman;
		this.eggman.facingRight = right;
		this.startX = position.x;
		this.startY = position.y;
		const inset = this.travelWidth * (0.08 + Math.random() * 0.16);
		this.targetX = right ? this.travelWidth - inset : inset;
		this.targetY =
			this.startY < this.hoverY
				? this.hoverY + DIP_DEPTH
				: this.hoverY - CLIMB_HEIGHT;
		this.duration = Math.abs(this.targetX - this.startX) / FLIGHT_SPEED;
		this.elapsed = 0;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		if (this.duration === 0) {
			return;
		}

		this.elapsed += dt;
		// Swing phase is independent of flight passes and sprite direction.
		this.swingTime = (this.swingTime + dt) % SWING_DURATION;
		this.eggman.ballAngle =
			SWING_AMPLITUDE *
			Math.sin((2 * Math.PI * this.swingTime) / SWING_DURATION);

		const progress = Math.min(1, this.elapsed / this.duration);
		const eased = progress * progress * (3 - 2 * progress);
		const { position } = this.eggman;
		position.x = this.startX + (this.targetX - this.startX) * eased;
		position.y = this.startY + (this.targetY - this.startY) * eased;
		if (progress === 1) {
			this.startPass(!this.eggman.facingRight);
		}
	}
}
