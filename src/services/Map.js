import Sprite from "@lib/Sprite.js";
import { imageDefinitions } from "@src/assets.js";
import { TileName } from "@src/enums.js";
import Tile from "./Tile.js";

/**
 * Drawable tile layers, with each layer stored in a flat array.
 */
export default class Tilemap {
	/**
	 * Resolves Tiled IDs to tiles from the corresponding sprite sheets.
	 * @param {GameServices} services Loaded game services.
	 * @param {MapDefinition} mapDefinition Level data exported from Tiled.
	 */
	constructor(services, mapDefinition) {
		this.width = mapDefinition.width;
		this.height = mapDefinition.height;
		this.tileWidth = mapDefinition.tileWidth;
		this.tileHeight = mapDefinition.tileHeight;
		// Player collision currently uses square tiles.
		this.tileSize = this.tileWidth;

		// Gameplay objects use this layer as placement data for their own sprites.
		const tileLayers = mapDefinition.layers.filter(
			(layer) => layer.name !== "objects",
		);
		/** @type {Map<number, { firstGid: number, sprites: Sprite[], firstSolidId: number }>} */
		const sheetsByGid = new Map();

		for (const tileset of mapDefinition.tilesets) {
			// Tiled paths start in assets/maps; manifest paths start at the game root.
			const path = tileset.imageSource.replace(/^\.\.\//, "./assets/");
			const definition = imageDefinitions.find((image) => image.path === path);
			if (!definition) {
				continue;
			}

			const sprites = Sprite.loadByGrid(
				services.images.get(definition.name),
				this.tileWidth,
				this.tileHeight,
			);
			// The starting sheet's first eight rows contain scenery above the grass.
			const firstSolidId =
				definition.name === TileName.BumpyStraight ? 8 * tileset.columns : 0;
			const sheet = { firstGid: tileset.firstGid, sprites, firstSolidId };
			for (let id = 0; id < tileset.tileCount; id++) {
				sheetsByGid.set(sheet.firstGid + id, sheet);
			}
		}

		this.layers = tileLayers.map(({ name, tiles }) => ({
			name,
			tiles: tiles.map((gid) => {
				if (gid === 0) {
					return null;
				}

				const sheet = sheetsByGid.get(gid);
				if (!sheet) {
					throw new Error(`No loaded tileset for GID ${gid} in "${name}".`);
				}

				const id = gid - sheet.firstGid;
				return new Tile(id, sheet.sprites, id >= sheet.firstSolidId);
			}),
		}));
	}

	/**
	 * Draws each layer in Tiled order, from background to foreground.
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		for (const layer of this.layers) {
			for (let row = 0; row < this.height; row++) {
				for (let col = 0; col < this.width; col++) {
					layer.tiles[col + row * this.width]?.render(
						context,
						col * this.tileWidth,
						row * this.tileHeight,
					);
				}
			}
		}
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the coordinates identify a map cell.
	 */
	isInBounds(col, row) {
		return (
			Number.isInteger(col) &&
			Number.isInteger(row) &&
			col >= 0 &&
			col < this.width &&
			row >= 0 &&
			row < this.height
		);
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @param {string} [layerName="Tile Layer 1"] Tiled layer to query.
	 * @returns {Tile | null} The tile, or null for an empty or missing cell.
	 */
	getTileAt(col, row, layerName = "Tile Layer 1") {
		if (!this.isInBounds(col, row)) {
			return null;
		}

		const layer = this.layers.find(({ name }) => name === layerName);
		return layer?.tiles[col + row * this.width] ?? null;
	}

	/**
	 * Checks whether a terrain tile blocks movement.
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the terrain tile is solid.
	 */
	isSolidTileAt(col, row) {
		return this.getTileAt(col, row)?.isSolid ?? false;
	}
}
