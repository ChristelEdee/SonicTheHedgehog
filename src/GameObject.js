import Vector from "@lib/Vector.js";

/**
 * Base for anything in the level with a position, size, and velocity.
 */
export default class GameObject {
	/**
	 * @param {number} [x=0]
	 * @param {number} [y=0]
	 * @param {number} [width=0]
	 * @param {number} [height=0]
	 */
	constructor(x = 0, y = 0, width = 0, height = 0) {
		this.position = new Vector(x, y);
		this.dimensions = new Vector(width, height);
		this.velocity = new Vector(0, 0);
	}

	/**
	 * Override in subclasses.
	 *
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {}

	/**
	 * Override in subclasses.
	 *
	 * @param {CanvasRenderingContext2D} _context Rendering context.
	 * @returns {void}
	 */
	render(_context) {}
}
