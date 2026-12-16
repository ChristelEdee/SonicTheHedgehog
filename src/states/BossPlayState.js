import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { bossArena } from "@src/config/bossArena.js";
import { DEBUG_TOGGLE_KEY, objectSpriteConfig } from "@src/config/config.js";
import Eggman from "@src/entities/enemies/Eggman.js";
import Sonic from "@src/entities/Sonic.js";
import {
	MusicName,
	PlayerStateName,
	SpriteSheetsName,
	StateName,
} from "@src/enums.js";
import Tilemap from "@src/services/Map.js";
import { resolveBossCollision } from "./boss/resolveBossCollision.js";
import BossCelebration from "./player/BossCelebration.js";

/**
 * Runs the boss arena in a fixed, canvas-sized view.
 * @extends {State<Partial<BossEntryStats>>}
 */
export default class BossPlayState extends State {
	static TIME_LIMIT = 45;
	timeRemaining = BossPlayState.TIME_LIMIT;
	/** @type {number | null} */
	deathDelay = null;

	/** @type {Tilemap | undefined} */
	tileMap;

	/** @type {Player | undefined} */
	player;

	/** @type {BossCelebration | undefined} */
	celebration;

	/**
	 * Builds the map when entering the boss arena.
	 * @param {Partial<BossEntryStats>} props Inventory from Green Hill, if supplied.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.deathDelay = null;
		this.celebration = undefined;

		this.game.sounds.play(MusicName.Robotnik);

		this.timeRemaining = BossPlayState.TIME_LIMIT;

		const { x, y, width, height } = objectSpriteConfig.lifeIcon[0];
		this.lifeIcon = new Sprite(
			this.game.images.get(SpriteSheetsName.Objects2),
			x,
			y,
			width,
			height,
		);

		this.tileMap = new Tilemap(this.game, bossArena);
		this.tileMap.ringCount = props.rings ?? this.tileMap.ringCount;
		this.tileMap.lifeCount = props.lives ?? this.tileMap.lifeCount;

		const player = new Sonic(
			this.game,
			bossArena.spawn.x,
			bossArena.spawn.y,
			this.tileMap,
		);

		this.player = player;
		this.eggman = new Eggman(
			this.game,
			this.game.canvas.width,
			48,
			this.tileMap,
		);
	}

	/** Stops the arena music when leaving. */
	exit() {
		this.game.sounds.stop(MusicName.Robotnik);
		if (this.celebration) {
			this.game.sounds.stop(MusicName.ZoneClear);
		}
		super.exit();
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		if (this.game.input.isKeyPressed(Input.KEYS.P, false)) {
			this.game.stateMachine.pause(StateName.Pause, {
				restartState: StateName.Boss,
				restartProps: this.activeProps,
			});
			return;
		}

		if (this.celebration) {
			if (this.celebration.update(dt)) {
				this.game.stateMachine.change(StateName.Victory);
			}
			return;
		}

		const player = this.player;
		if (!player) {
			return;
		}

		player.update(dt);
		this.eggman?.update(dt);
		if (
			this.eggman?.lives === 0 &&
			this.eggman.position.x >= this.game.canvas.width
		) {
			this.game.sounds.stop(MusicName.Robotnik);
			this.celebration = new BossCelebration(this.game, player);
			return;
		}

		if (this.eggman?.lives !== 0 && this.updateTimer(dt)) {
			return;
		}

		if (!player.isDead && this.eggman) {
			resolveBossCollision(player, this.eggman);
		}

		if (player.isDead) {
			this.updateDeath(player, dt);
			return;
		}

		this.tileMap?.update(dt, player);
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
	 * @param {Player} player Sonic during the death animation.
	 * @param {number} dt Elapsed seconds.
	 */
	updateDeath(player, dt) {
		// Wait until the entire death sprite is below the current view.
		const frame = player.getAnimation("death").getCurrentFrame();
		const spriteTop = player.position.y + player.dimensions.y - frame.height;

		if (spriteTop < this.game.canvas.height) {
			return;
		}

		this.deathDelay = this.deathDelay === null ? 1 : this.deathDelay - dt;
		if (this.deathDelay > 1e-9) {
			return;
		}
		this.deathDelay = null;

		if (player.map.lifeCount === 0) {
			this.game.stateMachine.change(StateName.GameOver);
			return;
		}

		if (this.timeRemaining <= 1e-9) {
			this.timeRemaining = BossPlayState.TIME_LIMIT;
		}

		player.respawn(bossArena.spawn.x, bossArena.spawn.y);
		this.game.sounds.play(MusicName.Robotnik);
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		if (!this.tileMap || !this.player || !this.lifeIcon) {
			return;
		}

		const { width, height } = this.game.canvas;
		context.save();
		context.fillStyle = "#1c77cd";
		context.fillRect(0, 0, width, height);
		context.restore();
		this.tileMap?.render(context);

		if (this.celebration) {
			this.celebration.render(context);
		} else {
			this.player?.render(context);
		}

		this.eggman?.render(context);

		context.save();

		context.font = "14px Joystix, monospace";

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
		context.textAlign = "left";
		context.textBaseline = "top";

		if (this.tileMap.ringCount === 0) context.fillStyle = "#cb0c0c";
		else context.fillStyle = "#fff34c";

		context.fillText("RINGS", 8, 38);
		context.fillStyle = "#fff";
		context.textAlign = "right";
		context.fillText(String(this.tileMap.ringCount), 130, 38);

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
