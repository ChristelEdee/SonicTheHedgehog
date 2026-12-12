import State from "@lib/State.js";
import { EggmanStateName } from "@src/enums.js";

const ENTRY_SPEED = 120;

/** Flies Eggman in from the right and parks him at the arena midpoint. */
export default class BossEnteringState extends State {
	/**
	 * @param {GameServices} services Game services.
	 * @param {import("@src/entities/enemies/Eggman.js").default} eggman Boss to move.
	 */
	constructor(services, eggman) {
		super(services);
		this.eggman = eggman;
		this.targetX =
			(eggman.arena.width * eggman.arena.tileWidth - eggman.dimensions.x) / 2;
	}

	/** Faces into the arena and starts the approach. */
	enter() {
		this.eggman.facingRight = false;
		this.eggman.velocity.x = -ENTRY_SPEED;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		const { position, velocity } = this.eggman;
		position.x = Math.max(this.targetX, position.x + velocity.x * dt);
		if (position.x === this.targetX) {
			velocity.x = 0;

			//Make the wrecking ball appear
			this.eggman.stateMachine.change(EggmanStateName.Deploying);
		}
	}
}
