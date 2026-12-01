import Sprite from "@lib/Sprite.js";
import { imageDefinitions } from "@src/assets.js";
import { flatSurfaces, slopeProfiles } from "@src/config/slopeProfiles.js";
import { SpriteSheetsName, TileName } from "@src/enums.js";
import Ring from "@src/objects/Ring.js";
import Tile from "./Tile.js";

/**
 * Drawable tile layers, with each layer stored in a flat array.
 */
export default class Tilemap {
	/** @type {Ring[]} */
	rings = [];

	/**
	 * Resolves Tiled IDs to tiles from the corresponding sprite sheets.
	 * @param {GameServices} services Loaded game services.
	 * @param {MapDefinition} mapDefinition Level data exported from Tiled.
	 */
	constructor(services, mapDefinition) {
		this.services = services;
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
		/** @type {Map<number, { firstGid: number, sprites: Sprite[], name: string }>} */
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
			const sheet = {
				firstGid: tileset.firstGid,
				sprites,
				name: definition.name,
			};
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
				const { x, y } = sheet.sprites[id];
				const profile = slopeProfiles[sheet.name];
				if (!profile) {
					const band = flatSurfaces[sheet.name]?.find(
						([left, right]) => x >= left && x < right,
					);
					const hasSurface = flatSurfaces[sheet.name]?.some(
						([left, right, top]) => x >= left && x < right && y === top,
					);
					const isStep =
						sheet.name === TileName.Hop ||
						sheet.name === TileName.HopWithBackground ||
						sheet.name === TileName.TwoHops;
					const depth = band ? band[2] - y : this.tileHeight;
					return new Tile(
						id,
						sheet.sprites,
						hasSurface ? { left: 0, right: 0 } : undefined,
						isStep && depth <= 0 ? { left: depth, right: depth } : undefined,
					);
				}

				const column = x / this.tileWidth;
				// The upper ledge ends at x = 128 in slope-down.png.
				const rightY =
					sheet.name === TileName.SlopeDown && column === 7
						? profile[column]
						: profile[column + 1];
				const surface = {
					left: profile[column] - y,
					right: rightY - y,
					downhillLip: sheet.name === TileName.SlopeDown && column === 7,
					downhillEntry: sheet.name === TileName.SlopeDown && column === 8,
				};
				if (
					Math.max(surface.left, surface.right) < 0 ||
					Math.min(surface.left, surface.right) >= this.tileHeight
				) {
					return new Tile(
						id,
						sheet.sprites,
						undefined,
						Math.max(surface.left, surface.right) < 0 ? surface : undefined,
					);
				}
				return new Tile(id, sheet.sprites, surface, surface);
			}),
		}));

		this.initializeObjectTiles();
	}

	/**
	 * Replaces object tiles with their game objects.
	 *
	 * @private
	 * @returns {void}
	 */
	initializeObjectTiles() {
		const spriteSheet = this.services.images.get(SpriteSheetsName.Objects2);

		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				const tileId = this.getTileAt(x, y)?.id;
				const pixelX = x * this.tileSize;
				const pixelY = y * this.tileSize;

				if (tileId === Tile.RING) {
					this.rings.push(new Ring(pixelX, pixelY, spriteSheet));
				}
			}
		}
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
	 * @param {number} x World pixel X of a foot.
	 * @param {number} row Tile row to sample.
	 * @returns {number | null} World Y of the surface in this cell.
	 */
	getFloorAt(x, row) {
		const col = Math.floor(x / this.tileWidth);
		const surface = this.getTileAt(col, row)?.surface;
		if (!surface) {
			return null;
		}

		const { left, right } = surface;
		const fraction = (x - col * this.tileWidth) / this.tileWidth;
		const y = left + (right - left) * fraction;
		return y >= 0 && y < this.tileHeight ? row * this.tileHeight + y : null;
	}

	/**
	 * Follows the steep drop between the two connected edges on SlopeDown.
	 * @param {number} previousX Previous world X of the trailing foot.
	 * @param {number} x Current world X of the trailing foot.
	 * @param {number} feet Previous floor Y.
	 * @returns {number | null} The matching downhill surface.
	 */
	getDownhillFloor(previousX, x, feet) {
		const previousCol = Math.floor(previousX / this.tileWidth);
		const col = Math.floor(x / this.tileWidth);
		const row = Math.floor(feet / this.tileHeight);
		if (
			col !== previousCol + 1 ||
			!this.getTileAt(previousCol, row)?.surface?.downhillLip
		) {
			return null;
		}

		// The curve starts seven tile rows below the lip in the source art.
		for (let offset = 7; offset <= 9; offset++) {
			const entryRow = row + offset;
			if (this.getTileAt(col, entryRow)?.surface?.downhillEntry) {
				const floor = this.getFloorAt(x, entryRow);
				if (floor !== null) {
					return floor;
				}
			}
		}
		return null;
	}

	/**
	 * @param {number} x World pixel X.
	 * @param {number} y World pixel Y.
	 * @returns {boolean} Whether the point enters the side of a ramp or step.
	 */
	isInsideBank(x, y) {
		const col = Math.floor(x / this.tileWidth);
		const row = Math.floor(y / this.tileHeight);
		const bank = this.getTileAt(col, row)?.bank;
		if (!bank) {
			return false;
		}
		const fraction = (x - col * this.tileWidth) / this.tileWidth;
		const top =
			row * this.tileHeight + bank.left + (bank.right - bank.left) * fraction;
		return y >= top;
	}
}
