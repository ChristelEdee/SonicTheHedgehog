import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import StateMachine from "@lib/StateMachine.js";
import { objectSpriteConfig, sonicSpriteConfig } from "@src/config/config.js";
import {
	CharacterName,
	MusicName,
	PlayerStateName,
	SpriteSheetsName,
} from "@src/enums.js";
import GameObject from "@src/GameObject.js";
import PlayerDeathState from "@src/states/player/PlayerDeathState.js";
import PlayerHitState from "@src/states/player/PlayerHitState.js";
import PlayerIdlingState from "@src/states/player/PlayerIdlingState.js";
import PlayerJumpingState from "@src/states/player/PlayerJumpingState.js";
import PlayerRunningState from "@src/states/player/PlayerRunningState.js";
import PlayerWalkingState from "@src/states/player/PlayerWalkingState.js";

/**
 * The player character. Movement, animation, and drawing live in the player
 * states; this class holds what every state shares.
 */
export default class Sonic extends GameObject {
	/** Sprite height in pixels. */
	static HEIGHT = 24;

	/** The sprite sheet draws characters facing left. */
	facingRight = true;
	isOnGround = false;

	/** @type {number | null} Floor to reach while descending a steep slope face. */
	downhillTarget = null;

	//Used when player gets hurt by an enemy or spikes
	invincibleTime = 0;

	/** Seconds of monitor-granted invincibility remaining. */
	invincibilityPowerupTime = 0;

	/** @returns {boolean} Whether the monitor's protection is active. */
	get isInvincible() {
		return this.invincibilityPowerupTime > 0;
	}

	/**
	 * @param {GameServices} services Game services.
	 * @param {number} x
	 * @param {number} y
	 * @param {TileMap} map Level the player moves through.
	 * @param {string} [character=CharacterName.Sonic] Character sprite set.
	 */
	constructor(services, x, y, map, character = CharacterName.Sonic) {
		super(x, y, 16, Sonic.HEIGHT);
		this.previousBottom = y + Sonic.HEIGHT;
		this.services = services;
		this.map = map;
		this.character = character;

		this.sprites = Sprite.loadByConfig(
			services.images.get(character),
			sonicSpriteConfig,
		);

		/** @type {PlayerAnimationSet} */
		this.animations = {
			idle: new Animation(this.sprites.idle, 0.2),
			walk: new Animation(this.sprites.walk, 0.1),
			run: new Animation(this.sprites.run, 0.08),
			jump: new Animation(this.sprites.jump, 0.08),
			hit: new Animation(this.sprites.hit, 0.2),
			death: new Animation(this.sprites.death, 0.2),
			lookup: new Animation(this.sprites.lookup, 0.2),
			duck: new Animation(this.sprites.duck, 0.2),
		};

		const effects = Sprite.loadByConfig(
			services.images.get(SpriteSheetsName.Objects2),
			{ sparkles: objectSpriteConfig.invincibilitySparkles },
		);
		this.sparkles = new Animation(effects.sparkles, 0.1);

		//------- States ------
		this.stateMachine = new StateMachine();
		this.stateMachine.add(
			PlayerStateName.Idling,
			new PlayerIdlingState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Walking,
			new PlayerWalkingState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Running,
			new PlayerRunningState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Jumping,
			new PlayerJumpingState(services, this),
		);

		this.stateMachine.add(
			PlayerStateName.Hit,
			new PlayerHitState(services, this),
		);

		this.stateMachine.add(
			PlayerStateName.Death,
			new PlayerDeathState(services, this),
		);

		this.stateMachine.add(
			PlayerStateName.LookingUp,
			new PlayerIdlingState(services, this, "lookup"),
		);
		this.stateMachine.add(
			PlayerStateName.Ducking,
			new PlayerIdlingState(services, this, "duck"),
		);

		this.stateMachine.change(PlayerStateName.Idling);
	}

	/**
	 * @param {keyof PlayerAnimationSet} name Animation name.
	 * @returns {SpriteAnimation} That animation.
	 */
	getAnimation(name) {
		return this.animations[name];
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.previousBottom = this.position.y + this.dimensions.y;
		this.stateMachine.update(dt);

		if (this.isDead) {
			return;
		}

		this.invincibleTime = Math.max(0, this.invincibleTime - dt);

		if (this.isInvincible) {
			this.invincibilityPowerupTime = Math.max(
				0,
				this.invincibilityPowerupTime - dt,
			);
			this.sparkles.update(dt);
		}

		//Handling the end of invincibility
		if (!this.isInvincible || this.invincibilityPowerupTime <= 0) {
			this.services.sounds.stop(MusicName.Invincibile);
			this.services.sounds.play(MusicName.GreenHillZone);
		}
	}

	/** Starts or refreshes the invincibility monitor effect. */
	activateInvincibility() {
		this.invincibilityPowerupTime = 10;

		this.services.sounds.stop(MusicName.GreenHillZone);
		this.services.sounds.play(MusicName.Invincibile);

		this.sparkles.refresh();
	}

	/**
	 * @param {number} [direction] Horizontal knockback direction.
	 * @returns {boolean} Whether the hit was accepted.
	 */
	hurt(direction = this.facingRight ? -1 : 1) {
		if (
			this.isDead ||
			this.invincibleTime > 0 ||
			this.isInvincible ||
			this.stateMachine.currentState ===
				this.stateMachine.states.get(PlayerStateName.Hit)
		) {
			return false;
		}

		if (this.map.ringCount <= 0) {
			this.stateMachine.change(PlayerStateName.Death);
			return true;
		}

		this.stateMachine.change(PlayerStateName.Hit);
		this.velocity.x = direction * Math.abs(this.velocity.x);
		return true;
	}

	/** @returns {boolean} Whether Sonic is in his death state. */
	get isDead() {
		return (
			this.stateMachine.currentState ===
			this.stateMachine.states.get(PlayerStateName.Death)
		);
	}

	/**
	 * @param {number} x Spawn X.
	 * @param {number} y Spawn Y.
	 */
	respawn(x, y) {
		//Music comes back
		this.map.services.sounds.play(MusicName.GreenHillZone);

		//Reset score and ring count
		this.map.ringCount = 0;
		this.map.score = 0;

		//Place Sonic back at the beginning of the map
		this.position.x = x;
		this.position.y = y;
		this.previousBottom = y + this.dimensions.y;
		this.velocity.x = 0;
		this.velocity.y = 0;
		this.facingRight = true;
		this.stateMachine.change(PlayerStateName.Idling);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		//---Rendering flickering after a player gets hurt------
		const hidden =
			this.invincibleTime > 0 && Math.floor(this.invincibleTime * 10) % 2 === 0;
		context.save();
		if (hidden) context.globalAlpha = 0.3;
		//-----------------------------------------------------

		this.stateMachine.render(context);
		context.restore();
		if (this.isInvincible) {
			const frame = this.sparkles.getCurrentFrame();
			frame.render(
				context,
				Math.round(this.position.x + (this.dimensions.x - frame.width) / 2),
				Math.round(this.position.y + (this.dimensions.y - frame.height) / 2),
			);
		}
	}
}
