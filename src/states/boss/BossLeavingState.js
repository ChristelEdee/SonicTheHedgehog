import State from "@lib/State.js";

const RETREAT_SPEED = 160;

/** Flies the Eggmobile off the right side of the arena. */
export default class BossLeavingState extends State {
	/**
	 * @param {GameServices} services Game services.
	 * @param {import("@src/entities/enemies/Eggman.js").default} eggman Retreating boss.
	 */
	constructor(services, eggman) {
		super(services);
		this.eggman = eggman;
	}

	/** Faces the exit. */
	enter() {
		this.eggman.facingRight = true;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		this.eggman.position.x += RETREAT_SPEED * dt;
	}
}
