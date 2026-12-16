import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY } from "@src/config/config.js";
import { map } from "@src/config/map.js";
import Camera from "@src/services/Camera.js";
import Tilemap from "@src/services/Map.js";

/**
 * Draws the opening view of the level.
 */
export default class PlayState extends State {
	/** @type {Tilemap | undefined} */
	tileMap;

	/** @type {Camera | undefined} */
	camera;

	/**
	 * Builds the map when entering gameplay.
	 * @param {Record<string, never>} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		const canvas = this.game.canvas;
		this.tileMap = new Tilemap(this.game, map);
		const worldWidth = this.tileMap.width * this.tileMap.tileWidth;
		const worldHeight = this.tileMap.height * this.tileMap.tileHeight;

		this.camera = new Camera(
			this.game.input,
			canvas.width,
			canvas.height,
			worldWidth,
			worldHeight,
		);
		// Start at the same opening view as before camera movement.
		this.camera.y = this.camera.clamp(
			24 * this.tileMap.tileHeight,
			worldHeight - canvas.height,
		);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { debug, input } = this.game;

		this.camera?.update(dt);

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (!this.tileMap || !this.camera) {
			return;
		}

		context.save();
		const { width, height } = this.game.canvas;
		context.fillStyle = "#1c77cd";
		context.fillRect(0, 0, width, height);
		context.restore();

		this.camera.applyTransform(context);
		this.tileMap.render(context);
		this.camera.resetTransform(context);
	}
}
