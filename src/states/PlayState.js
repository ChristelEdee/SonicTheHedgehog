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

		this.camera = new Camera(
			this.game.input,
			canvas.width,
			canvas.height,
			this.tileMap.width * 16,
			this.tileMap.height * 16,
		);
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { debug, input } = this.game;

		this.camera?.update(_dt);

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (!this.tileMap) {
			return;
		}

		// Start above the bottom of the map so the opening shows more scenery.
		const viewTop = 24 * this.tileMap.tileHeight;

		context.save();
		const { width, height } = this.game.canvas;
		context.fillStyle = "#1c77cd";
		context.fillRect(0, 0, width, height);

		context.translate(0, -viewTop);

		if (!this.tileMap || !this.camera) {
			return;
		}

		// Everything drawn between these two calls is in world space.
		this.camera.applyTransform(context);
		this.tileMap.render(context);
		context.restore();
		this.camera.resetTransform(context);
	}
}
