import Input from "@lib/Input.js";
import State from "@lib/State.js";
import {
	getGravity,
	PlayerSettings,
	toPixels,
} from "@src/config/PlayerSettings.js";
import { PlayerStateName } from "@src/enums.js";

/**
 * Moves a value toward a target by at most maxDelta, without overshooting.
 *
 * @param {number} value Current value.
 * @param {number} target Value to move toward.
 * @param {number} maxDelta Largest allowed change.
 * @returns {number} New value.
 */
function approach(value, target, maxDelta) {
	if (value < target) {
		return Math.min(value + maxDelta, target);
	}

	return Math.max(value - maxDelta, target);
}

/**
 * Shared physics, tile collision, and drawing for every player state. Each
 * state picks the animation to show in enter().
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class PlayerState extends State {
	/** @type {SpriteAnimation | undefined} */
	animation;

	/**
	 * @param {GameServices} game Game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game);
		this.player = player;
	}

	/**
	 * Whether this state is still the player's current state. A state that
	 * changes partway through its update should stop updating.
	 *
	 * @returns {boolean} Whether this state is active.
	 */
	get isActive() {
		return this.player.stateMachine.currentState === this;
	}

	/**
	 * Applies physics. Subclasses read input before calling this so a key
	 * press affects the same frame it is read in.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.applyGravity(dt);
		this.updatePosition(dt);
		this.animation?.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const frame = this.animation?.getCurrentFrame();

		if (!frame) {
			return;
		}

		// Round once, when drawing: whole pixels keep the sprite crisp, while
		// the stored position keeps its fractions.
		const x = Math.round(this.player.position.x);
		const y = Math.round(this.player.position.y);

		context.save();

		// The sprite sheet faces RIGHT, so mirror the sprite when facing left.
		if (!this.player.facingRight) {
			context.scale(-1, 1);
			context.translate(-x - this.player.dimensions.x, y);
		} else {
			context.translate(x, y);
		}

		const { x: width, y: height } = this.player.dimensions;
		frame.render(context, (width - frame.width) / 2, height - frame.height);
		context.restore();
	}

	/**
	 * Which way the player is pushing. A wins if both A and D are held.
	 *
	 * @returns {number} -1 for left (A), 1 for right (D), 0 for neither.
	 */
	getInputDirection() {
		if (this.game.input.isKeyHeld(Input.KEYS.A)) {
			return -1;
		}

		if (this.game.input.isKeyHeld(Input.KEYS.D)) {
			return 1;
		}

		return 0;
	}

	/**
	 * Selects the ground animation using the player's current speed.
	 *
	 * @returns {void}
	 */
	changeToGroundState() {
		const speed = Math.abs(this.player.velocity.x);
		const machine = this.player.stateMachine;
		let nextState = PlayerStateName.Walking;
		if (speed >= toPixels(PlayerSettings.walkSpeed)) {
			nextState = PlayerStateName.Running;
		} else if (speed === 0 && this.getInputDirection() === 0) {
			nextState = PlayerStateName.Idling;
		}

		if (machine.currentState !== machine.states.get(nextState)) {
			machine.change(nextState);
		}
	}

	/**
	 * Accelerates toward run speed while A or D is held, and slows to a stop
	 * when neither is held.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	handleHorizontalMovement(dt) {
		const velocity = this.player.velocity;
		const topSpeed = toPixels(PlayerSettings.runSpeed);
		const direction = this.getInputDirection();

		if (direction !== 0) {
			this.player.facingRight = direction > 0;
		}

		if (direction === 0) {
			velocity.x = approach(
				velocity.x,
				0,
				toPixels(PlayerSettings.deceleration) * dt,
			);
		} else {
			velocity.x = approach(
				velocity.x,
				direction * topSpeed,
				toPixels(PlayerSettings.acceleration) * dt,
			);
		}
	}

	/**
	 * Pulls the player down while in the air, up to a maximum fall speed.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	applyGravity(dt) {
		if (this.player.isOnGround) {
			return;
		}

		const velocity = this.player.velocity;

		velocity.y = Math.min(
			velocity.y + getGravity() * dt,
			toPixels(PlayerSettings.maxFallSpeed),
		);
	}

	/**
	 * Moves one axis at a time, resolving tile collisions after each.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updatePosition(dt) {
		const dx = this.player.velocity.x * dt;
		const dy = this.player.velocity.y * dt;

		this.player.position.x += dx;
		this.checkHorizontalCollisions();
		this.player.position.y += dy;
		this.checkVerticalCollisions();

		// Keep the player inside the map. The position is not rounded here:
		// slow movement is less than a pixel per frame, and rounding every frame
		// would erase it. render() rounds when drawing instead.
		this.player.position.x = Math.max(
			0,
			Math.min(
				this.player.position.x,
				this.player.map.width * this.player.map.tileSize -
					this.player.dimensions.x,
			),
		);
	}

	/**
	 * @returns {void}
	 */
	checkHorizontalCollisions() {
		const tileSize = this.player.map.tileSize;
		const tileLeft = Math.floor(this.player.position.x / tileSize);
		const tileRight = Math.floor(
			(this.player.position.x + this.player.dimensions.x) / tileSize,
		);
		const tileTop = Math.floor(this.player.position.y / tileSize);
		const tileBottom = Math.floor(
			(this.player.position.y + this.player.dimensions.y - 1) / tileSize,
		);

		if (this.player.velocity.x > 0) {
			// Moving right
			for (let y = tileTop; y <= tileBottom; y++) {
				if (this.player.map.isSolidTileAt(tileRight, y)) {
					this.player.position.x =
						tileRight * tileSize - this.player.dimensions.x;
					this.player.velocity.x = 0;
					break;
				}
			}
		} else if (this.player.velocity.x < 0) {
			// Moving left
			for (let y = tileTop; y <= tileBottom; y++) {
				if (this.player.map.isSolidTileAt(tileLeft, y)) {
					this.player.position.x = (tileLeft + 1) * tileSize;
					this.player.velocity.x = 0;
					break;
				}
			}
		}
	}

	/**
	 * Columns the player stands on and bumps their head in.
	 *
	 * @returns {{ left: number; right: number }} Leftmost and rightmost columns.
	 */
	getFeetColumns() {
		const tileSize = this.player.map.tileSize;

		return {
			left: Math.floor(this.player.position.x / tileSize),
			right: Math.floor(
				(this.player.position.x + this.player.dimensions.x - 1) / tileSize,
			),
		};
	}

	/**
	 * @returns {void}
	 */
	checkVerticalCollisions() {
		const tileSize = this.player.map.tileSize;
		const { left: tileLeft, right: tileRight } = this.getFeetColumns();
		const tileTop = Math.floor(this.player.position.y / tileSize);
		const tileBottom = Math.floor(
			(this.player.position.y + this.player.dimensions.y) / tileSize,
		);

		this.player.isOnGround = false;

		if (this.player.velocity.y >= 0) {
			// Falling or on ground
			if (this.checkSolidCollision(tileLeft, tileRight, tileBottom)) {
				this.player.position.y =
					tileBottom * tileSize - this.player.dimensions.y;
				this.player.velocity.y = 0;
				this.player.isOnGround = true;
			}
		} else if (this.player.velocity.y < 0) {
			// Jumping
			if (
				this.player.map.isSolidTileAt(tileLeft, tileTop) ||
				this.player.map.isSolidTileAt(tileRight, tileTop)
			) {
				this.player.position.y = (tileTop + 1) * tileSize;
				this.player.velocity.y = 0;
			}
		}
	}

	/**
	 * @param {number} tileLeft Leftmost column under the player.
	 * @param {number} tileRight Rightmost column under the player.
	 * @param {number} tileBottom Row under the player.
	 * @returns {boolean} Whether the player is standing on a solid tile.
	 */
	checkSolidCollision(tileLeft, tileRight, tileBottom) {
		return (
			this.player.map.isSolidTileAt(tileLeft, tileBottom) ||
			this.player.map.isSolidTileAt(tileRight, tileBottom)
		);
	}
}
