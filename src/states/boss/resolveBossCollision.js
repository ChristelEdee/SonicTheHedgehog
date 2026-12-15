import { isAABBCollision, isCircleTouchingRectangle } from "@lib/Collision.js";

/**
 * Resolves contact with the Eggmobile and the visible part of its ball.
 * @param {Player} player Sonic in the arena.
 * @param {import("@src/entities/enemies/Eggman.js").default} eggman Moving boss.
 */
export function resolveBossCollision(player, eggman) {
	const { position, dimensions, map } = player;
	const box = {
		x: position.x,
		y: position.y,
		width: dimensions.x,
		height: dimensions.y,
	};
	const body = getBodyBounds(eggman);
	const ball = getBallGeometry(eggman);
	const hitsBody = isAABBCollision(box, body);
	const hitsBall = touchesBall(box, ball);
	const placements = [];

	if (hitsBody) {
		placements.push(...placementsAroundBody(box, body));
	}
	if (hitsBall) {
		placements.push(...placementsAroundBall(box, ball));
	}

	placements.sort(
		(a, b) =>
			Math.abs(a.x - box.x) +
			Math.abs(a.y - box.y) -
			(Math.abs(b.x - box.x) + Math.abs(b.y - box.y)),
	);
	for (const placement of placements) {
		const rect = { ...box, ...placement };
		if (
			rect.x < 0 ||
			rect.x + rect.width > map.width * map.tileWidth ||
			isAABBCollision(rect, body) ||
			touchesBall(rect, ball) ||
			crossesFloor(map, box, rect)
		) {
			continue;
		}

		applyPlacement(player, rect);
		break;
	}

	//Handling the damages
	if (hitsBody) {
		eggman.hurt();
	}
	if (hitsBall && eggman.lives > 0) {
		player.hurt(box.x + box.width / 2 < ball.center.x ? -1 : 1);
	}
}

/** @param {import("@src/entities/enemies/Eggman.js").default} eggman Moving boss. */
function getBodyBounds(eggman) {
	return {
		x: Math.round(eggman.position.x) + 5,
		y: Math.round(eggman.position.y) + 2,
		width: eggman.dimensions.x - 10,
		height: eggman.dimensions.y - 2,
	};
}

/** @param {import("@src/entities/enemies/Eggman.js").default} eggman Moving boss. */
function getBallGeometry(eggman) {
	const mount = eggman.ballMount;
	const radius = eggman.wreckingBall.width / 2 - 1;
	const offset = eggman.ballOffsetY + eggman.wreckingBall.height / 2;
	const center = {
		x: mount.x - Math.sin(eggman.ballAngle) * offset,
		y: mount.y + Math.cos(eggman.ballAngle) * offset,
	};
	const clippingAtMount = eggman.ballExtension < eggman.fullBallExtension;

	return {
		mount,
		radius,
		center,
		clippingAtMount,
		visible: eggman.ballExtension > 0,
	};
}

/**
 * @param {CollisionRectangle} rect Sonic's potential position.
 * @param {ReturnType<typeof getBallGeometry>} ball Current ball geometry.
 */
function touchesBall(rect, ball) {
	const { visible, clippingAtMount, mount, center, radius } = ball;
	if (!visible) {
		return false;
	}
	const y = clippingAtMount ? Math.max(rect.y, mount.y) : rect.y;
	const height = rect.y + rect.height - y;
	return (
		height > 0 &&
		isCircleTouchingRectangle(center, radius, { ...rect, y, height })
	);
}

/**
 * @param {CollisionRectangle} box Sonic's current bounds.
 * @param {CollisionRectangle} body Eggmobile bounds.
 */
function placementsAroundBody(box, body) {
	return [
		{ x: body.x - box.width, y: box.y },
		{ x: body.x + body.width, y: box.y },
		{ x: box.x, y: body.y - box.height },
		{ x: box.x, y: body.y + body.height },
	];
}

/**
 * @param {CollisionRectangle} box Sonic's current bounds.
 * @param {ReturnType<typeof getBallGeometry>} ball Current ball geometry.
 */
function placementsAroundBall(box, ball) {
	const { clippingAtMount, mount, center, radius } = ball;
	const visibleTop = clippingAtMount ? Math.max(box.y, mount.y) : box.y;
	const nearestY = Math.max(visibleTop, Math.min(center.y, box.y + box.height));
	const nearestX = Math.max(box.x, Math.min(center.x, box.x + box.width));
	const halfWidth = Math.sqrt(
		Math.max(0, radius ** 2 - (center.y - nearestY) ** 2),
	);
	const halfHeight = Math.sqrt(
		Math.max(0, radius ** 2 - (center.x - nearestX) ** 2),
	);
	const top = clippingAtMount
		? Math.max(mount.y, center.y - halfHeight)
		: center.y - halfHeight;
	return [
		{ x: center.x - halfWidth - box.width - 0.001, y: box.y },
		{ x: center.x + halfWidth + 0.001, y: box.y },
		{ x: box.x, y: top - box.height - 0.001 },
		{ x: box.x, y: center.y + halfHeight + 0.001 },
	];
}

/**
 * @param {TileMap} map Boss arena.
 * @param {CollisionRectangle} box Sonic's current bounds.
 * @param {CollisionRectangle} rect Proposed bounds after separation.
 */
function crossesFloor(map, box, rect) {
	if (rect.y <= box.y) {
		return false;
	}

	const feet = box.y + box.height;
	const nextFeet = rect.y + rect.height;
	const x = rect.x + rect.width / 2;
	for (
		let row = Math.floor(feet / map.tileHeight);
		row <= Math.floor(nextFeet / map.tileHeight);
		row++
	) {
		const floor = map.getFloorAt(x, row);
		if (floor !== null && floor >= feet && floor < nextFeet) {
			return true;
		}
	}
	return false;
}

/**
 * @param {Player} player Sonic in the arena.
 * @param {CollisionRectangle} rect Resolved bounds.
 */
function applyPlacement(player, rect) {
	const { position, velocity } = player;
	const dx = rect.x - position.x;
	const dy = rect.y - position.y;
	position.x = rect.x;
	position.y = rect.y;
	if (dx * velocity.x < 0) {
		velocity.x = 0;
	}
	if (dy * velocity.y < 0) {
		velocity.y = 0;
	}
	if (dy < 0 && velocity.y >= 0) {
		player.isOnGround = true;
	}
}
