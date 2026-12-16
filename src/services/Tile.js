import Sprite from "@lib/Sprite.js";

/**
 * One cell of the tile map. Ids are zero-based indexes into the tile sheet.
 */
export default class Tile {
	static SIZE = 16;

	/**The special tile IDs */
	static RING = 4499;

	/**
	 * @param {number} id Zero-based tile sheet index.
	 * @param {readonly Sprite[]} sprites Every sprite in the tile sheet.
	 * @param {{left: number, right: number, downhillLip?: boolean, downhillEntry?: boolean}} [surface] Floor Y at the tile's left and right edges.
	 * @param {{left: number, right: number}} [bank] Top of terrain that blocks side entry.
	 */
	constructor(id, sprites, surface, bank) {
		this.sprites = sprites;
		this.id = id;
		this.surface = surface;
		this.bank = bank;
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
