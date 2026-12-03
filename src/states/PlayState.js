import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY, objectSpriteConfig } from "@src/config/config.js";
import { map } from "@src/config/map.js";
import Sonic from "@src/entities/Sonic.js";
import {
	MusicName,
	PlayerStateName,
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

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { debug, input } = this.game;

		// --- TIMER ----
		this.timeRemaining = Math.max(0, this.timeRemaining - dt);
		if (this.timeRemaining <= 1e-9 && this.player && !this.player.isDead) {
			this.timeRemaining = 0;
			this.player.invincibilityPowerupTime = 0;
			this.player.stateMachine.change(PlayerStateName.Death);
			return;
		}

		this.player?.update(dt);
		if (this.player?.isDead && this.camera) {
			// Wait until the entire death sprite is below the current view.
			const frame = this.player.getAnimation("death").getCurrentFrame();
			const spriteTop =
				this.player.position.y + this.player.dimensions.y - frame.height;
			if (spriteTop >= this.camera.y + this.camera.viewportHeight + 1) {
				if (this.player.map.lifeCount === 0) {
					this.game.stateMachine.change(StateName.GameOver);
					return;
				}
				if (this.timeRemaining <= 1e-9) {
					this.timeRemaining = PlayState.TIME_LIMIT;
				}
				this.player.respawn(map.spawn.x, map.spawn.y);
				this.camera.snapToPlayer();
				this.game.sounds.play(MusicName.GreenHillZone);
			}
		} else if (this.player) {
			this.tileMap?.update(dt, this.player);
			if (!this.player.isDead) {
				this.camera?.update(dt);
			}
		}

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}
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

		//----- SCORE ------
		context.font = "14px Joystix, monospace";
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
		context.fillStyle = "#ca0606";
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
