import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import StateMachine from "@lib/StateMachine.js";
import { sonicSpriteConfig } from "@src/config/config.js";
import { CharacterName, PlayerStateName } from "@src/enums.js";
import GameObject from "@src/GameObject.js";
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

	/**
	 * @param {GameServices} services Game services.
	 * @param {number} x
	 * @param {number} y
	 * @param {TileMap} map Level the player moves through.
	 * @param {string} [character=CharacterName.Sonic] Character sprite set.
	 */
	constructor(services, x, y, map, character = CharacterName.Sonic) {
		super(x, y, 16, Sonic.HEIGHT);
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
			lookup: new Animation(this.sprites.lookup, 0.2),
			duck: new Animation(this.sprites.duck, 0.2),
		};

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
		this.stateMachine.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.stateMachine.render(context);
	}
}
