import Enemy from "./Enemy.js";

/** A Badnik that patrols until it reaches an obstacle or ledge. */
export default class Motobug extends Enemy {
	static SPEED = 100;

	/**
	 * @param {number} x
	 * @param {number} y
	 * @param {readonly Sprite[]} frames Motobug sprite frames.
	 * @param {TileMap} map Level the motobug rolls through.
	 */
	constructor(x, y, frames, map) {
		super(x, y, frames[0].width, frames[0].height, frames);
		this.map = map;
		this.velocity.x = -Motobug.SPEED;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		if (this.isDefeated) {
			return;
		}
		super.update(dt);

		this.patrol(dt, this.map);
	}
}
