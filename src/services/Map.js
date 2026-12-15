import Animation from "@lib/Animation.js";
import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import { imageDefinitions } from "@src/assets.js";
import {
	enemySpriteConfig,
	objectSpriteConfig,
	ringSparkleSpriteConfig,
} from "@src/config/config.js";
import { flatSurfaces, slopeProfiles } from "@src/config/slopeProfiles.js";
import Crabmeat from "@src/entities/enemies/Crabmeat.js";
import Fireball from "@src/entities/enemies/Fireball.js";
import Motobug from "@src/entities/enemies/Motobug.js";
import { SoundName, SpriteSheetsName, TileName } from "@src/enums.js";
import GoalSign from "@src/objects/GoalSign.js";
import Powerup from "@src/objects/Powerup.js";
import Ring from "@src/objects/Ring.js";
import Tile from "./Tile.js";

/** @typedef {{ firstGid: number, sprites: Sprite[], name: string, columns: number }} TileSheet */

/**
 * Drawable tile layers, with each layer stored in a flat array.
 */
export default class Tilemap {
	/** @type {GoalSign | undefined} */
	goalSign;

	/** @type {Ring[]} */
	rings = [];
	ringCount = 0;

	/**@type {number} Sonic's lives */
	lifeCount = 1;

	/** @type {number} Level score */
	score = 0;

	/** @type {readonly Sprite[]} */
	ringFrames = [];

	/** @type {{ sprite: Sprite, x: number, y: number }[]} */
	objectSprites = [];

	/** @type {Motobug[]} */
	motobugs = [];

	/** @type {Crabmeat[]} */
	crabmeats = [];

	/** @type {Fireball[]} */
	fireballs = [];

	/** @type {readonly Sprite[]} */
	explosionFrames = [];

	/** @type {{ animation: Animation<Sprite>, centerX: number, feetY: number }[]} */
	effects = [];

	/** @type {readonly Sprite[] | undefined} */
	ringSparkleFrames;

	/** @type {Powerup[]} */
	ringPowerups = [];

	/** @type {Powerup[]} */
	lifePowerups = [];

	/** @type {Powerup[]} */
	invincibilityPowerups = [];

	/** @type {(CollisionRectangle & { pointSide?: "top" | "left", onJumpLand?: (player: Player) => void })[]} */
	solidObjects = [];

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

		const sheetsByGid = this.loadTileSheets(mapDefinition.tilesets);
		this.layers = this.buildTileLayers(mapDefinition.layers, sheetsByGid);
		this.initializeObjectTiles(mapDefinition);
		this.initializeEnemyTiles(mapDefinition);
	}

	/**
	 * Loads sprite sheets and indexes them by Tiled's global tile IDs.
	 * @param {readonly MapTilesetDefinition[]} tilesets Tiled tilesets.
	 * @private
	 */
	loadTileSheets(tilesets) {
		/** @type {Map<number, TileSheet>} */
		const sheetsByGid = new Map();

		for (const tileset of tilesets) {
			// Tiled paths start in assets/maps; manifest paths start at the game root.
			const path = tileset.imageSource.replace(/^\.\.\//, "./assets/");
			const definition = imageDefinitions.find((image) => image.path === path);
			if (!definition) {
				continue;
			}

			const sprites = Sprite.loadByGrid(
				this.services.images.get(definition.name),
				this.tileWidth,
				this.tileHeight,
			);
			const sheet = {
				firstGid: tileset.firstGid,
				sprites,
				name: definition.name,
				columns: tileset.columns,
			};
			for (let id = 0; id < tileset.tileCount; id++) {
				sheetsByGid.set(sheet.firstGid + id, sheet);
			}
		}
		return sheetsByGid;
	}

	/**
	 * @param {readonly MapLayerDefinition[]} layers Tiled map layers.
	 * @param {Map<number, TileSheet>} sheetsByGid Loaded tileset lookup.
	 * @private
	 */
	buildTileLayers(layers, sheetsByGid) {
		// Gameplay objects use this layer as placement data for their own sprites.
		const tileLayers = layers.filter(
			(layer) => layer.name !== "objects" && layer.name !== "enemies",
		);
		return tileLayers.map(({ name, tiles }) => ({
			name,
			tiles: tiles.map((gid, index) => {
				if (gid === 0) {
					return null;
				}
				const sheet = sheetsByGid.get(gid);
				if (!sheet) {
					throw new Error(`No loaded tileset for GID ${gid} in "${name}".`);
				}
				const id = gid - sheet.firstGid;
				const profile = slopeProfiles[sheet.name];
				return profile
					? this.createSlopeTile(sheet, id, index, profile)
					: this.createFlatTile(sheet, id, index, tiles);
			}),
		}));
	}

	/**
	 * @param {TileSheet} sheet Tile's source sheet.
	 * @param {number} id Local tile ID.
	 * @param {number} index Cell index in the layer.
	 * @param {readonly number[]} tiles Layer's raw Tiled IDs.
	 * @private
	 */
	createFlatTile(sheet, id, index, tiles) {
		const { x, y } = sheet.sprites[id];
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
		// A step wall needs its grass cap directly above it in this placement.
		// Reused dirt tiles behind the lower path are scenery.
		const heightInRows = -depth / this.tileHeight;
		const capIndex = index - heightInRows * this.width;
		const hasStepWall =
			isStep &&
			band !== undefined &&
			band[0] > 0 &&
			depth <= 0 &&
			tiles[capIndex] === tiles[index] - heightInRows * sheet.columns;
		return new Tile(
			id,
			sheet.sprites,
			hasSurface ? { left: 0, right: 0 } : undefined,
			hasStepWall ? { left: depth, right: depth } : undefined,
		);
	}

	/**
	 * @param {TileSheet} sheet Tile's source sheet.
	 * @param {number} id Local tile ID.
	 * @param {number} index Cell index in the layer.
	 * @param {readonly number[]} profile Ground heights for this slope sheet.
	 * @private
	 */
	createSlopeTile(sheet, id, index, profile) {
		const { x, y } = sheet.sprites[id];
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
		// The repeated dirt below the upper hill is a backdrop for the lower route.
		const isLowerRouteBackdrop =
			sheet.name === TileName.UpHill && index >= 29 * this.width;
		if (
			Math.max(surface.left, surface.right) < 0 ||
			Math.min(surface.left, surface.right) >= this.tileHeight
		) {
			return new Tile(
				id,
				sheet.sprites,
				undefined,
				!isLowerRouteBackdrop && Math.max(surface.left, surface.right) < 0
					? surface
					: undefined,
			);
		}
		return new Tile(
			id,
			sheet.sprites,
			surface,
			isLowerRouteBackdrop ? undefined : surface,
		);
	}

	/**
	 * Creates one enemy for each top-left marker in the enemies layer.
	 * @param {MapDefinition} mapDefinition Level data.
	 * @private
	 */
	initializeEnemyTiles(mapDefinition) {
		const placements = mapDefinition.layers.find(
			({ name }) => name === "enemies",
		);
		if (!placements) {
			return;
		}

		const sprites = Sprite.loadByConfig(
			this.services.images.get(SpriteSheetsName.Badniks),
			enemySpriteConfig,
		);
		this.explosionFrames = Sprite.loadByConfig(
			this.services.images.get(SpriteSheetsName.Objects2),
			{ explosion: objectSpriteConfig.explosion },
		).explosion;
		const motobugGid = mapDefinition.tilesets.find(({ imageSource }) =>
			imageSource.endsWith("/motobug.png"),
		)?.firstGid;
		const crabmeatGid = mapDefinition.tilesets.find(({ imageSource }) =>
			imageSource.endsWith("/crabmeat.png"),
		)?.firstGid;

		for (const [index, gid] of placements.tiles.entries()) {
			const sprite =
				gid === motobugGid
					? sprites.motobug[0]
					: gid === crabmeatGid
						? sprites.crabmeat[0]
						: undefined;
			if (sprite) {
				const x = (index % this.width) * this.tileWidth;
				const y =
					(Math.floor(index / this.width) + 2) * this.tileHeight -
					sprite.height;
				if (gid === motobugGid) {
					this.motobugs.push(new Motobug(x, y, sprites.motobug, this));
				} else {
					this.crabmeats.push(
						new Crabmeat(x, y, sprites.crabmeat, this, sprites.fireball[0]),
					);
				}
			}
		}
	}

	/**
	 * @param {number} x Launch center X.
	 * @param {number} y Launch center Y.
	 * @param {number} direction Horizontal launch direction.
	 * @param {Sprite} sprite Projectile sprite.
	 */
	spawnFireball(x, y, direction, sprite) {
		this.fireballs.push(new Fireball(x, y, direction, sprite));
	}

	/**
	 * Spawns game objects and sprites from the Tiled placement layer.
	 * @param {MapDefinition} mapDefinition Level data.
	 * @private
	 * @returns {void}
	 */
	initializeObjectTiles(mapDefinition) {
		const placements = mapDefinition.layers.find(
			(layer) => layer.name === "objects",
		);
		if (!placements) {
			return;
		}

		const spriteSheet = this.services.images.get(SpriteSheetsName.Objects2);
		const sprites = Sprite.loadByConfig(spriteSheet, objectSpriteConfig);
		this.ringFrames = sprites.ring;
		for (const [index, gid] of placements.tiles.entries()) {
			if (gid === 0) {
				continue;
			}

			const tileset = mapDefinition.tilesets.find(
				({ firstGid, tileCount }) =>
					gid >= firstGid && gid < firstGid + tileCount,
			);
			if (!tileset) {
				continue;
			}
			const source = tileset.imageSource.split("/").pop() ?? "";
			const id = gid - tileset.firstGid;
			const x = (index % this.width) * this.tileWidth;
			const y = Math.floor(index / this.width) * this.tileHeight;
			this.spawnObjectTile(source, id, x, y, sprites);
		}
	}

	/**
	 * Spawns the object represented by one placement marker.
	 * @param {string} source Tileset filename.
	 * @param {number} id Local tile ID.
	 * @param {number} x World X.
	 * @param {number} y World Y.
	 * @param {ReturnType<typeof Sprite.loadByConfig>} sprites Object sprites.
	 * @private
	 */
	spawnObjectTile(source, id, x, y, sprites) {
		if (source === "ring-frames.png") {
			this.rings.push(new Ring(x, y, this.ringFrames));
		} else if (source === "objects-transparent.png" && (id === 0 || id === 7)) {
			const sprite = sprites.spikes[id === 0 ? 0 : 3];
			this.objectSprites.push({ sprite, x, y });
			this.solidObjects.push({
				x,
				y,
				width: sprite.width,
				height: sprite.height,
				pointSide: id === 0 ? "top" : "left",
			});
		} else if (id === 0) {
			// Multi-tile objects spawn once, at their top-left marker.
			switch (source) {
				case "rings-box.png":
					this.spawnRingMonitor(
						x,
						y,
						sprites.monitor[0],
						sprites.ringMonitorBreak,
					);
					break;
				case "invisibility-box.png":
					this.spawnInvincibilityMonitor(
						x,
						y,
						sprites.monitor[1],
						sprites.invincibilityMonitorBreak,
					);
					break;
				case "life-box.png":
					this.spawnLifeMonitor(
						x,
						y,
						sprites.monitor[2],
						sprites.lifeMonitorBreak,
					);
					break;
				case "sign.png": {
					const sheet = this.services.images.get(
						SpriteSheetsName.CommonObjects,
					);
					this.goalSign = new GoalSign(sheet, x, y);
					break;
				}
			}
		}
	}

	/**
	 * Adds a ring monitor and registers its jump landing reward.
	 * @param {number} x World X.
	 * @param {number} y World Y.
	 * @param {Sprite} intact Monitor sprite.
	 * @param {readonly Sprite[]} breakFrames Break animation frames.
	 * @private
	 */
	spawnRingMonitor(x, y, intact, breakFrames) {
		const monitor = new Powerup(x, y, intact, breakFrames);
		this.ringPowerups.push(monitor);
		this.solidObjects.push({
			x,
			y,
			width: monitor.dimensions.x,
			height: monitor.dimensions.y,
			onJumpLand: () => {
				if (monitor.breakOpen()) {
					this.ringCount += 10;
					this.score += 100; //Breaking a powerup monitor gives you +100 points
					this.services.sounds.play(SoundName.Powerup);
				}
			},
		});
	}

	/**
	 * Adds a ring monitor and registers its jump landing reward.
	 * @param {number} x World X.
	 * @param {number} y World Y.
	 * @param {Sprite} intact Monitor sprite.
	 * @param {readonly Sprite[]} breakFrames Break animation frames.
	 * @private
	 */
	spawnInvincibilityMonitor(x, y, intact, breakFrames) {
		const monitor = new Powerup(x, y, intact, breakFrames);
		this.invincibilityPowerups.push(monitor);
		this.solidObjects.push({
			x,
			y,
			width: monitor.dimensions.x,
			height: monitor.dimensions.y,
			onJumpLand: (player) => {
				if (monitor.breakOpen()) {
					this.score += 100; //Breaking a powerup monitor gives you +100 points
					player.activateInvincibility();
					this.services.sounds.play(SoundName.Powerup);
				}
			},
		});
	}

	/**
	 * Adds a life monitor and registers its jump landing reward.
	 * @param {number} x
	 * @param {number} y
	 * @param {Sprite} intact Monitor sprite
	 * @param {readonly Sprite[]} breakFrames
	 */
	spawnLifeMonitor(x, y, intact, breakFrames) {
		const monitor = new Powerup(x, y, intact, breakFrames);
		this.lifePowerups.push(monitor);
		this.solidObjects.push({
			x,
			y,
			width: monitor.dimensions.x,
			height: monitor.dimensions.y,
			onJumpLand: () => {
				if (monitor.breakOpen()) {
					this.lifeCount += 1;
					this.score += 100; //Breaking a powerup monitor gives you +100 points
					console.log(this.lifeCount);
					this.services.sounds.play(SoundName.Powerup);
				}
			},
		});
	}

	/**
	 * Scatters the entire ring count at Sonic's position.
	 * @param {number} x World X.
	 * @param {number} y World Y.
	 */
	scatterRings(x, y) {
		const count = this.ringCount;
		if (count === 0) {
			return;
		}

		// The boss arena can inherit rings without a Tiled objects layer.
		if (this.ringFrames.length === 0) {
			this.ringFrames = Sprite.loadByConfig(
				this.services.images.get(SpriteSheetsName.Objects2),
				{ ring: objectSpriteConfig.ring },
			).ring;
		}
		this.ringCount = 0;
		for (let i = 0; i < count; i++) {
			const ring = new Ring(x, y, this.ringFrames);
			const angle = count === 1 ? 0 : (i / (count - 1) - 0.5) * 2.5;
			const speed = 145 + (i % 4) * 18;
			ring.lifespan = Ring.SCATTER_LIFESPAN;
			ring.velocity.x = Math.sin(angle) * speed;
			ring.velocity.y = -Math.cos(angle) * speed;
			this.rings.push(ring);
		}
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {Player} player Sonic, after movement for this frame.
	 * @returns {void}
	 */
	update(dt, player) {
		//---- MONITORS ----
		for (const monitor of this.ringPowerups) {
			monitor.update(dt);
		}
		for (const monitor of this.lifePowerups) {
			monitor.update(dt);
		}
		for (const monitor of this.invincibilityPowerups) {
			monitor.update(dt);
		}

		// ---- PLAYER BOUNDS ------
		const playerBounds = {
			x: player.position.x,
			y: player.position.y,
			width: player.dimensions.x,
			height: player.dimensions.y,
		};
		this.effects = this.effects.filter(({ animation }) => {
			animation.update(dt);
			return !animation.isDone();
		});
		for (const enemy of [...this.motobugs, ...this.crabmeats]) {
			enemy.update(dt);
			const hitbox = enemy.getHitbox();
			if (!enemy.isDefeated && isAABBCollision(playerBounds, hitbox)) {
				if (enemy.onCollideWithPlayer(player)) {
					this.effects.push({
						animation: new Animation(this.explosionFrames, 0.08, 1),
						centerX: Math.round(hitbox.x + hitbox.width / 2),
						feetY: Math.round(hitbox.y + hitbox.height),
					});
				}
			}
		}
		this.fireballs = this.fireballs.filter((fireball) => {
			fireball.update(dt);
			if (fireball.lifespan <= 0) {
				return false;
			}
			if (isAABBCollision(playerBounds, fireball.getHitbox())) {
				player.hurt(Math.sign(fireball.velocity.x));
				return false;
			}
			return true;
		});

		// ---- RINGS -----
		for (const ring of this.rings) {
			ring.update(dt);
			ring.updateScatter(dt, this);
			ring.isCollected =
				ring.canCollect &&
				isAABBCollision(playerBounds, {
					x: ring.position.x,
					y: ring.position.y,
					width: ring.dimensions.x,
					height: ring.dimensions.y,
				});
			if (ring.isCollected) {
				this.ringCount++;
				this.services.sounds.play(SoundName.Ring);
				this.ringSparkleFrames ??= Sprite.loadByConfig(
					this.services.images.get(SpriteSheetsName.CommonObjects),
					ringSparkleSpriteConfig,
				).sparkle;
				this.effects.push({
					animation: new Animation(this.ringSparkleFrames, 0.08, 1),
					centerX: Math.round(ring.position.x + ring.dimensions.x / 2),
					feetY: Math.round(ring.position.y + ring.dimensions.y),
				});
			}
		}

		this.rings = this.rings.filter(
			(ring) => !ring.isCollected && ring.lifespan !== 0,
		);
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
		for (const { sprite, x, y } of this.objectSprites) {
			sprite.render(context, x, y);
		}
		this.goalSign?.render(context);
		for (const enemy of [...this.motobugs, ...this.crabmeats]) {
			enemy.render(context);
		}
		for (const fireball of this.fireballs) {
			fireball.render(context);
		}
		for (const { animation, centerX, feetY } of this.effects) {
			const frame = animation.getCurrentFrame();
			frame.render(context, centerX - frame.width / 2, feetY - frame.height);
		}
		for (const ring of this.rings) {
			ring.render(context);
		}
		for (const monitor of this.ringPowerups) {
			monitor.render(context);
		}
		for (const monitor of this.lifePowerups) {
			monitor.render(context);
		}
		for (const monitor of this.invincibilityPowerups) {
			monitor.render(context);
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
