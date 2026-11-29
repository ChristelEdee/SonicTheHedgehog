import Sprite from "@lib/Sprite.js";

/**
 * One cell of the tile map. Ids are zero-based indexes into the tile sheet.
 */
export default class Tile {
	static SIZE = 16;

	/**
	 * @param {number} id Zero-based tile sheet index.
	 * @param {readonly Sprite[]} sprites Every sprite in the tile sheet.
	 */
	constructor(id, sprites) {
		this.sprites = sprites;
		this.id = id;
	}
}
