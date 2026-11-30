import { TileName } from "@src/enums.js";

// Ground Y in the source image at each 16-pixel column boundary.
/** @type {Record<string, readonly number[]>} */
export const slopeProfiles = {
	[TileName.SlopeUp]: [
		192, 192, 191, 189, 185, 176, 164, 128, 128, 128, 128, 128, 128, 128, 128,
		128, 128,
	],
	[TileName.SlopeDown]: [
		16, 16, 16, 16, 16, 16, 16, 16, 128, 164, 176, 184, 192, 192, 192, 192, 192,
	],
	[TileName.UpHill]: [
		128, 128, 124, 120, 116, 114, 110, 104, 96, 88, 80, 72, 72, 68, 64, 64, 64,
	],
	[TileName.DownHill]: [
		128, 128, 128, 132, 140, 144, 148, 152, 156, 164, 172, 180, 184, 188, 192,
		192, 192,
	],
};
