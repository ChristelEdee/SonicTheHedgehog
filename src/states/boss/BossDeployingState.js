import State from "@lib/State.js";
import { EggmanStateName } from "@src/enums.js";

const DEPLOY_SPEED = 64;

/** Lowers the wrecking ball straight down from the Eggmobile. */
export default class BossDeployingState extends State {
	/**
	 * @param {GameServices} services Game services.
	 * @param {import("@src/entities/enemies/Eggman.js").default} eggman Boss deploying the ball.
	 */
	constructor(services, eggman) {
		super(services);
		this.eggman = eggman;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		const eggman = this.eggman;
		eggman.ballExtension = Math.min(
			eggman.fullBallExtension,
			eggman.ballExtension + DEPLOY_SPEED * dt,
		);
		if (eggman.ballExtension === eggman.fullBallExtension) {
			eggman.stateMachine.change(EggmanStateName.Battling);
		}
	}
}
