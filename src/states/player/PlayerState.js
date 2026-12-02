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
		if (!this.isActive) {
			return;
		}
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
		} else if (velocity.x * direction < 0) {
			velocity.x = approach(
				velocity.x,
				0,
				toPixels(PlayerSettings.turnDeceleration) * dt,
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
	 * Moves the player and lands only on upward-facing terrain surfaces.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updatePosition(dt) {
		// Sample the ramp several times if a frame covers a large distance.
		const distance = Math.abs(this.player.velocity.x * dt);
		const steps = Math.max(1, Math.ceil(distance / 4));
		for (let i = 0; i < steps; i++) {
			this.moveAlongTerrain(dt / steps);
			if (!this.isActive) {
				break;
			}
		}
	}

	/**
	 * @param {number} dt Elapsed seconds for this movement step.
	 * @returns {void}
	 */
	moveAlongTerrain(dt) {
		const { position, dimensions, map, velocity } = this.player;
		if (this.player.downhillTarget !== null) {
			this.descendSlopeFace(dt, this.player.downhillTarget);
			return;
		}
		const previousX = position.x;
		const previousFeet = position.y + dimensions.y;
		// A grounded player can follow a steep ramp without snapping up a full tile.
		const step = this.player.isOnGround ? (map.tileSize * 3) / 4 : 0;

		position.x = Math.max(
			0,
			Math.min(
				position.x + velocity.x * dt,
				map.width * map.tileSize - dimensions.x,
			),
		);
		if (this.blockObjectSides(previousX)) {
			return;
		}
		if (position.x !== previousX) {
			const leadingX =
				position.x + (position.x > previousX ? dimensions.x - 1 : 0);
			const floor =
				step > 0 ? this.findFloor(previousFeet - step, previousFeet) : null;
			const footY = floor ?? previousFeet + Math.min(0, velocity.y * dt);
			const leadingFloor = map.getFloorAt(
				leadingX,
				Math.floor((footY + 0.001) / map.tileSize),
			);
			// Terrain art above a continuous lower path can overlap the hitbox.
			const hasFloorAhead =
				leadingFloor !== null && Math.abs(leadingFloor - footY) < 0.001;
			if (!hasFloorAhead && map.isInsideBank(leadingX, footY - 0.001)) {
				position.x = previousX;
				// Keep jump momentum so Sonic can continue as soon as his feet clear the lip.
				if (velocity.y >= 0) {
					velocity.x = 0;
				}
			}
		}
		position.y += velocity.y * dt;
		this.player.isOnGround = false;

		if (velocity.y < 0) {
			return;
		}

		const feet = position.y + dimensions.y;
		let floor = this.findFloor(previousFeet - step, feet + step);
		let hitTop = false;

		/** @type {((player: Player) => void) | undefined} */
		let onJumpLand;
		for (const object of map.solidObjects) {
			if (
				position.x < object.x + object.width &&
				position.x + dimensions.x > object.x &&
				previousFeet <= object.y &&
				feet >= object.y &&
				(floor === null || object.y <= floor)
			) {
				onJumpLand =
					object.y === floor
						? (object.onJumpLand ?? onJumpLand)
						: object.onJumpLand;
				hitTop =
					object.y === floor
						? hitTop || object.pointSide === "top"
						: object.pointSide === "top";
				floor = object.y;
			}
		}

		if (floor !== null) {
			if (
				velocity.y > 0 &&
				!hitTop &&
				this === this.player.stateMachine.states.get(PlayerStateName.Jumping)
			) {
				onJumpLand?.(this.player);
			}
			position.y = floor - dimensions.y;
			velocity.y = 0;
			this.player.isOnGround = true;
			if (hitTop) {
				this.player.hurt();
			}
		} else if (step > 0) {
			this.player.downhillTarget = map.getDownhillFloor(
				previousX,
				position.x,
				previousFeet,
			);
		}
	}

	/**
	 * Stops horizontal movement at either side of a solid object.
	 * @param {number} previousX Player X before horizontal movement.
	 * @returns {boolean} Whether side contact triggered a hit.
	 */
	blockObjectSides(previousX) {
		const { position, dimensions, map, velocity } = this.player;
		const requestedX = position.x;
		let hitPoint = false;
		for (const object of map.solidObjects) {
			if (
				position.y >= object.y + object.height ||
				position.y + dimensions.y <= object.y
			) {
				continue;
			}
			const left = object.x - dimensions.x;
			const right = object.x + object.width;
			if (previousX <= left && position.x >= left && requestedX > previousX) {
				hitPoint =
					(position.x === left && hitPoint) || object.pointSide === "left";
				position.x = left;
			} else if (
				previousX >= right &&
				position.x <= right &&
				requestedX < previousX
			) {
				hitPoint = false;
				position.x = right;
			}
		}
		if (position.x !== requestedX) {
			velocity.x = 0;
		}
		return hitPoint && this.player.hurt(-1);
	}

	/**
	 * Moves down the near-vertical face before resuming horizontal movement.
	 * @param {number} dt Elapsed seconds for this movement step.
	 * @param {number} floor World Y of the curve below the face.
	 * @returns {void}
	 */
	descendSlopeFace(dt, floor) {
		const { position, dimensions, velocity } = this.player;
		const targetY = floor - dimensions.y;
		position.y = Math.min(position.y + toPixels(40) * dt, targetY);
		if (position.y === targetY) {
			this.player.downhillTarget = null;
			this.player.isOnGround = true;
			velocity.y = 0;
		}
	}

	/**
	 * Samples both feet and returns the highest floor in reach.
	 * @param {number} minY Highest world Y to consider.
	 * @param {number} maxY Lowest world Y to consider.
	 * @returns {number | null} Ground height, if found.
	 */
	findFloor(minY, maxY) {
		const { position, dimensions, map } = this.player;
		let floor = null;
		for (
			let row = Math.floor(minY / map.tileSize);
			row <= Math.floor(maxY / map.tileSize);
			row++
		) {
			for (const x of [position.x, position.x + dimensions.x - 1]) {
				const y = map.getFloorAt(x, row);
				if (y !== null && y >= minY && y <= maxY) {
					floor = floor === null ? y : Math.min(y, floor);
				}
			}
		}
		return floor;
	}
}
