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

// Flat grass and bridge surfaces, in source pixels. Each band is
// [left edge, right edge (exclusive), surface Y].
/** @type {Record<string, readonly (readonly [number, number, number])[]>} */
export const flatSurfaces = {
	[TileName.BumpyStraight]: [[0, 256, 128]],
	[TileName.BumpyStraightNoTrees]: [[0, 256, 128]],
	[TileName.StraightNoTrees]: [[0, 256, 192]],
	[TileName.Mountain]: [
		[0, 256, 192],
		[32, 224, 96],
	],
	[TileName.EdgeLeft]: [[0, 64, 192]],
	[TileName.EdgeRight]: [[192, 256, 128]],
	[TileName.Hop]: [
		[0, 64, 64],
		[64, 256, 16],
	],
	[TileName.HopWithBackground]: [
		[0, 64, 64],
		[64, 256, 16],
	],
	[TileName.TwoHops]: [
		[0, 96, 128],
		[96, 160, 96],
		[160, 256, 64],
	],
	[TileName.Bridge]: [[0, 256, 128]],
};
