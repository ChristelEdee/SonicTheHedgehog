import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY, objectSpriteConfig } from "@src/config/config.js";
import { map } from "@src/config/map.js";
import {
	getGravity,
	PlayerSettings,
	toPixels,
} from "@src/config/PlayerSettings.js";
import Sonic from "@src/entities/Sonic.js";
import {
	MusicName,
	PlayerStateName,
	SoundName,
	SpriteSheetsName,
	StateName,
} from "@src/enums.js";
import Camera from "@src/services/Camera.js";
import Tilemap from "@src/services/Map.js";

/**
 * Draws the opening view of the level.
 */
export default class PlayState extends State {
	static TIME_LIMIT = 90;
	timeRemaining = PlayState.TIME_LIMIT;
	/** @type {number | null} */
	deathDelay = null;

	/** @type {Tilemap | undefined} */
	tileMap;

	/** @type {Player | undefined} */
	player;

	/** @type {Camera | undefined} */
	camera;

	/**
	 * Builds the map when entering gameplay.
	 * @param {Record<string, never>} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.deathDelay = null;
		this.timeRemaining = PlayState.TIME_LIMIT;

		this.game.sounds.play(MusicName.GreenHillZone);

		const canvas = this.game.canvas;
		const { x, y, width, height } = objectSpriteConfig.lifeIcon[0];

		this.lifeIcon = new Sprite(
			this.game.images.get(SpriteSheetsName.Objects2),
			x,
			y,
			width,
			height,
		);

		this.tileMap = new Tilemap(this.game, map);
		const player = new Sonic(this.game, map.spawn.x, map.spawn.y, this.tileMap);
		this.player = player;
		const worldWidth = this.tileMap.width * this.tileMap.tileWidth;
		const worldHeight = this.tileMap.height * this.tileMap.tileHeight;

		this.camera = new Camera(
			player,
			canvas.width,
			canvas.height,
			worldWidth,
			worldHeight,
		);
	}

	/** Stops the level theme when leaving or restarting Green Hill. */
	exit() {
		this.game.sounds.stop(MusicName.GreenHillZone);
		super.exit();
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		if (this.game.input.isKeyPressed(Input.KEYS.P, false)) {
			this.game.stateMachine.pause(StateName.Pause, {
				restartState: StateName.Play,
			});
			return;
		}

		const sign = this.tileMap?.goalSign;
		if (sign?.isSpinning) {
			this.updateGoalSequence(dt, sign);
			return;
		}

		if (this.updateTimer(dt) || this.updatePlayerAndWorld(dt)) {
			return;
		}

		const { debug, input } = this.game;
		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {boolean} Whether time expired and triggered a death this frame.
	 */
	updateTimer(dt) {
		this.timeRemaining = Math.max(0, this.timeRemaining - dt);
		const player = this.player;
		if (this.timeRemaining > 1e-9 || !player || player.isDead) {
			return false;
		}

		this.timeRemaining = 0;
		player.invincibilityPowerupTime = 0;
		player.stateMachine.change(PlayerStateName.Death);
		return true;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {boolean} Whether a goal sequence or Game Over interrupted play.
	 */
	updatePlayerAndWorld(dt) {
		const player = this.player;
		if (!player) {
			return false;
		}

		const previousCenter = player.position.x + player.dimensions.x / 2;
		player.update(dt);
		if (this.tryStartGoalSequence(dt, player, previousCenter)) {
			return true;
		}

		if (player.isDead && this.camera) {
			return this.updateDeath(player, this.camera, dt);
		}

		this.tileMap?.update(dt, player);
		if (!player.isDead) {
			this.camera?.update(dt);
		}
		return false;
	}

	/**
	 * @param {Player} player Sonic during the death animation.
	 * @param {Camera} camera Current camera.
	 * @param {number} dt Elapsed seconds.
	 * @returns {boolean} Whether the game changed to Game Over.
	 */
	updateDeath(player, camera, dt) {
		// Wait until the entire death sprite is below the current view.
		const frame = player.getAnimation("death").getCurrentFrame();
		const spriteTop = player.position.y + player.dimensions.y - frame.height;
		if (spriteTop < camera.y + camera.viewportHeight + 1) {
			return false;
		}

		this.deathDelay = this.deathDelay === null ? 1 : this.deathDelay - dt;
		if (this.deathDelay > 1e-9) {
			return false;
		}
		this.deathDelay = null;

		if (player.map.lifeCount === 0) {
			this.game.stateMachine.change(StateName.GameOver);
			return true;
		}

		if (this.timeRemaining <= 1e-9) {
			this.timeRemaining = PlayState.TIME_LIMIT;
		}
		player.respawn(map.spawn.x, map.spawn.y);
		camera.snapToPlayer();
		this.game.sounds.play(MusicName.GreenHillZone);
		return false;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {Player} player Sonic after this frame's movement.
	 * @param {number} previousCenter Sonic's horizontal center before moving.
	 * @returns {boolean} Whether Sonic crossed the post and started the sequence.
	 */
	tryStartGoalSequence(dt, player, previousCenter) {
		const sign = this.tileMap?.goalSign;
		const center = player.position.x + player.dimensions.x / 2;
		if (
			!sign ||
			player.isDead ||
			previousCenter >= sign.centerX ||
			center < sign.centerX
		) {
			return false;
		}

		sign.isSpinning = true;
		player.facingRight = true;
		player.velocity.y = Math.max(0, player.velocity.y);
		player.stateMachine.change(PlayerStateName.Running);
		player.getAnimation("run").refresh();
		if (this.camera) {
			this.camera.update(dt);
			// Whole-pixel coordinates keep the world fixed as Sonic moves.
			this.camera.x = Math.round(this.camera.x);
			this.camera.y = Math.round(this.camera.y);
		}
		this.game.sounds.stop(MusicName.GreenHillZone);
		this.game.sounds.stop(MusicName.Invincibile);
		this.game.sounds.play(SoundName.Sign);
		this.game.sounds.play(MusicName.ZoneClear);
		return true;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {import("@src/objects/GoalSign.js").default} sign Active goal post.
	 */
	updateGoalSequence(dt, sign) {
		const hasExited = this.updateGoalRun(dt, sign.bottomY);
		if (sign.update(dt) && hasExited && this.tileMap) {
			this.game.stateMachine.change(StateName.LevelResults, {
				score: this.tileMap.score,
				rings: this.tileMap.ringCount,
				lives: this.tileMap.lifeCount,
				secondsLeft: Math.ceil(this.timeRemaining),
			});
		}
	}

	/**
	 * Runs Sonic out of the locked camera view during the goal sequence.
	 * @param {number} dt Elapsed seconds.
	 * @param {number} groundY Ground height at the goal post.
	 * @returns {boolean} Whether Sonic is fully offscreen.
	 */
	updateGoalRun(dt, groundY) {
		const { player, camera } = this;
		if (!player || !camera) {
			return true;
		}

		const animation = player.getAnimation("run");
		const viewRight = camera.x + camera.viewportWidth;
		const spriteLeft = () =>
			Math.round(player.position.x) +
			(player.dimensions.x - animation.getCurrentFrame().width) / 2;
		if (spriteLeft() >= viewRight) {
			return true;
		}

		player.position.x += toPixels(PlayerSettings.runSpeed) * dt;
		player.velocity.y += getGravity() * dt;
		player.position.y = Math.min(
			player.position.y + player.velocity.y * dt,
			groundY - player.dimensions.y,
		);
		animation.update(dt);
		return spriteLeft() >= viewRight;
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (!this.tileMap || !this.player || !this.camera || !this.lifeIcon) {
			return;
		}

		context.save();
		const { width, height } = this.game.canvas;
		context.fillStyle = "#1c77cd";
		context.fillRect(0, 0, width, height);
		context.restore();

		this.camera.applyTransform(context);
		this.tileMap.render(context);
		this.player.render(context);
		this.camera.resetTransform(context);

		context.save();

		context.font = "14px Joystix, monospace";

		//----- SCORE ------
		context.textAlign = "left";
		context.textBaseline = "top";
		context.shadowColor = "#161025";
		context.shadowOffsetX = 1;
		context.shadowOffsetY = 1;
		context.fillStyle = "#fff34c";
		context.fillText("SCORE", 8, 8);
		context.textAlign = "right";
		context.fillStyle = "#fff";
		context.fillText(String(this.tileMap.score), 130, 8);

		//------ TIMER -------

		const secondsLeft = Math.ceil(this.timeRemaining);
		const minutes = Math.floor(secondsLeft / 60);
		const seconds = String(secondsLeft % 60).padStart(2, "0");
		context.textAlign = "left";
		context.shadowColor = "#161025";
		context.shadowOffsetX = 1;
		context.shadowOffsetY = 1;
		context.fillStyle = "#fff34c";
		context.fillText("TIME", 8, 28);
		context.textAlign = "right";
		context.fillStyle = "#fff";
		context.fillText(`${minutes}:${seconds}`, 130, 28);

		//------ RINGS-------
		context.font = "14px Joystix, monospace";
		context.textAlign = "left";
		context.textBaseline = "top";
		context.shadowColor = "#161025";
		context.shadowOffsetX = 1;
		context.shadowOffsetY = 1;

		if (this.tileMap.ringCount === 0) context.fillStyle = "#cb0c0c";
		else context.fillStyle = "#fff34c";

		context.fillText("RINGS", 8, 48);
		context.fillStyle = "#fff";
		context.textAlign = "right";
		context.fillText(String(this.tileMap.ringCount), 130, 48);

		//------ LIFE COUNT -------
		const lifeY = height - 8 - this.lifeIcon.height;
		this.lifeIcon.render(context, 8, lifeY);

		context.font = "8px Joystix, monospace";
		context.textAlign = "left";
		context.fillStyle = "#fff34c";
		context.fillText("SONIC", 26, lifeY);
		context.fillStyle = "#fff";
		context.fillText(`x ${this.tileMap.lifeCount}`, 26, lifeY + 8);

		context.restore();
	}
}
