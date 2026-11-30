import Sprite from "@lib/Sprite.js";

/**
 * One cell of the tile map. Ids are zero-based indexes into the tile sheet.
 */
export default class Tile {
	static SIZE = 16;

	/**
	 * @param {number} id Zero-based tile sheet index.
	 * @param {readonly Sprite[]} sprites Every sprite in the tile sheet.
	 * @param {boolean} [isSolid=true] Whether the tile blocks movement.
	 */
	constructor(id, sprites, isSolid = true) {
		this.sprites = sprites;
		this.id = id;
		this.isSolid = isSolid;
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {number} x World pixel x.
	 * @param {number} y World pixel y.
	 * @returns {void}
	 */
	render(context, x, y) {
		this.sprites[this.id].render(context, x, y);
	}
}
