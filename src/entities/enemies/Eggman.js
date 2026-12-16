import Sprite from "@lib/Sprite.js";
import StateMachine from "@lib/StateMachine.js";
import { eggmanSpriteConfig } from "@src/config/config.js";
import { CharacterName, EggmanStateName, SoundName } from "@src/enums.js";
import GameObject from "@src/GameObject.js";
import BossBattlingState from "@src/states/boss/BossBattlingState.js";
import BossDefeatedState from "@src/states/boss/BossDefeatedState.js";
import BossDeployingState from "@src/states/boss/BossDeployingState.js";
import BossEnteringState from "@src/states/boss/BossEnteringState.js";
import BossLeavingState from "@src/states/boss/BossLeavingState.js";

const CHAIN_LINKS = 5;
const LINK_SPACING = 16;

/** Eggman and his flying machine. */
export default class Eggman extends GameObject {
	facingRight = false;
	ballExtension = 0;
	ballAngle = 0;
	lives = 10;

	/** Seconds before Eggman can take another hit. */
	invincibleTime = 0;

	/**
	 * @param {GameServices} services Game services.
	 * @param {number} x
	 * @param {number} y
	 * @param {TileMap} arena Arena the boss moves through.
	 * @param {string} [character=CharacterName.Eggman] Character sprite set.
	 */
	constructor(services, x, y, arena, character = CharacterName.Eggman) {
		const frame = eggmanSpriteConfig.eggmanOnEggmobile[0];
		super(x, y, frame.width, frame.height);

		this.services = services;
		this.arena = arena;
		this.character = character;

		const sprites = Sprite.loadByConfig(
			services.images.get(character),
			eggmanSpriteConfig,
		);

		this.sprite = sprites.eggmanOnEggmobile[0];
		this.chainLink = sprites.chainPiece[0];
		this.wreckingBall = sprites.hugeBall[0];
		this.explosionFrames = sprites.explosion;
		this.fullBallExtension =
			this.wreckingBall.height + CHAIN_LINKS * LINK_SPACING;

		//------- States ------
		this.stateMachine = new StateMachine();

		this.stateMachine.add(
			EggmanStateName.Entering,
			new BossEnteringState(services, this),
		);
		this.stateMachine.add(
			EggmanStateName.Deploying,
			new BossDeployingState(services, this),
		);
		this.stateMachine.add(
			EggmanStateName.Battling,
			new BossBattlingState(services, this),
		);
		this.stateMachine.add(
			EggmanStateName.Defeated,
			new BossDefeatedState(services, this),
		);
		this.stateMachine.add(
			EggmanStateName.Leaving,
			new BossLeavingState(services, this),
		);

		this.stateMachine.change(EggmanStateName.Entering);
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		this.invincibleTime = Math.max(0, this.invincibleTime - dt);
		this.stateMachine.update(dt);
	}

	get isBattling() {
		return (
			this.stateMachine.currentState ===
			this.stateMachine.states.get(EggmanStateName.Battling)
		);
	}

	/** Takes one hit when battling and the damage cooldown has expired. */
	hurt() {
		if (!this.isBattling || this.invincibleTime > 0 || this.lives === 0) {
			return;
		}

		this.lives--;
		this.invincibleTime = 1;
		if (this.lives === 0) {
			this.invincibleTime = 0;
			this.stateMachine.change(EggmanStateName.Defeated);
			return;
		}
		this.services.sounds.play(SoundName.EggmanHit);
	}

	get ballMount() {
		return {
			x: Math.round(this.position.x + this.dimensions.x / 2),
			y: Math.round(this.position.y + this.dimensions.y),
		};
	}

	get ballOffsetY() {
		return Math.round(this.ballExtension) - this.wreckingBall.height;
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		this.renderWreckingBall(context);
		this.stateMachine.render(context);
		if (Math.ceil(this.invincibleTime * 12) % 2 === 1) {
			return;
		}

		const x = Math.round(this.position.x);
		const y = Math.round(this.position.y);
		if (!this.facingRight) {
			this.sprite.render(context, x, y);
			return;
		}

		// The Eggmobile sprite faces left on the sheet.
		context.save();
		context.translate(x + this.sprite.width, y);
		context.scale(-1, 1);
		this.sprite.render(context, 0, 0);
		context.restore();
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	renderWreckingBall(context) {
		if (this.ballExtension <= 0) {
			return;
		}

		const mount = this.ballMount;
		const ball = this.wreckingBall;
		const ballY = this.ballOffsetY;
		const link = this.chainLink;

		// The mount clips the ball and chain as they emerge from the machine.
		context.save();
		context.translate(mount.x, mount.y);
		context.rotate(this.ballAngle);
		context.beginPath();
		context.rect(-ball.width / 2, 0, ball.width, this.fullBallExtension);
		context.clip();
		for (let index = CHAIN_LINKS; index >= 1; index--) {
			const linkY = ballY - index * LINK_SPACING;
			link.render(context, -link.width / 2, linkY);
		}
		ball.render(context, -ball.width / 2, ballY);
		context.restore();
	}
}
