import Input from "@lib/Input.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config/config.js";
import { ImageName, MusicName, StateName } from "@src/enums.js";

const POINTS_PER_RING = 100;
// Sonic 1 clear-time cutoffs, with each award scaled to 10%.
const TIME_BONUSES = [
	{ before: 30, points: 5000 },
	{ before: 45, points: 1000 },
	{ before: 60, points: 500 },
	{ before: 90, points: 400 },
	{ before: 120, points: 300 },
	{ before: 180, points: 200 },
	{ before: 240, points: 100 },
	{ before: 300, points: 50 },
];
const RANK_REVEAL_DELAY = 0.22;
const RANK_REVEAL_DURATION = 0.55;

// Green Hill offers 11,000 ring points and 4,900 gameplay points before time.
// S rewards a strong collection and combat run with a fast clear.
const ranks = [
	{ letter: "S", minimum: 12500, light: "#f5fcff", dark: "#9ab7d4" },
	{ letter: "A", minimum: 10100, light: "#ffe88a", dark: "#d59624" },
	{ letter: "B", minimum: 8000, light: "#b3f588", dark: "#479d46" },
	{ letter: "C", minimum: 5000, light: "#dfd3b8", dark: "#b8a487" },
	{ letter: "D", minimum: 3500, light: "#9b9da6", dark: "#4b4d57" },
	{ letter: "E", minimum: 0, light: "#bb865b", dark: "#784520" },
];

/**
 * Shows the score breakdown for the completed level.
 * @extends {State<BossEntryStats & { score: number, elapsedSeconds: number }>}
 */
export default class LevelResultsState extends State {
	timer = new Timer();
	isPromptVisible = true;
	revealTime = 0;

	/** @param {BossEntryStats & { score: number, elapsedSeconds: number }} props Final level stats. */
	enter(props) {
		super.enter(props);
		this.isPromptVisible = true;
		this.revealTime = 0;

		//Makes the prompt blink every 0.9 seconds.
		this.timer.every(0.9, () => {
			this.isPromptVisible = !this.isPromptVisible;
		});
	}

	/** Stops the clear jingle if the player continues before it ends. */
	exit() {
		this.timer.cancelAll();
		this.game.sounds.stop(MusicName.ZoneClear);
		super.exit();
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		this.timer.update(dt);
		this.revealTime += dt;

		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			const { rings, lives } = this.activeProps;
			this.game.stateMachine.change(StateName.Boss, { rings, lives });
		}
	}

	/** @param {CanvasRenderingContext2D} context Rendering context. */
	render(context) {
		const { score, rings, elapsedSeconds } = this.activeProps;
		const ringBonus = rings * POINTS_PER_RING;
		const timeBonus =
			TIME_BONUSES.find(({ before }) => elapsedSeconds < before)?.points ?? 0;
		const minutes = Math.floor(elapsedSeconds / 60);
		const seconds = String(elapsedSeconds % 60).padStart(2, "0");
		const finalScore = score + ringBonus + timeBonus;
		const centerX = CANVAS_WIDTH / 2;
		const panelWidth = 336;
		const panelLeft = centerX - panelWidth / 2;
		const scoreRight = panelLeft + 212;
		const panelTop = (CANVAS_HEIGHT - 196) / 2;

		this.game.images.render(ImageName.TitleScreenBackground, 0, 0);
		context.save();
		context.fillStyle = "#0c193c";
		context.fillRect(panelLeft, panelTop, panelWidth, 196);
		context.fillStyle = "#58e5fa";
		context.fillRect(panelLeft, panelTop, panelWidth, 2);

		context.textAlign = "center";
		context.fillStyle = "#fff34c";
		context.font = "18px Joystix, monospace";
		context.fillText("ZONE CLEARED", centerX, panelTop + 34);

		const rows = [
			["SCORE", score],
			[`RING BONUS (${rings})`, ringBonus],
			[`TIME BONUS (${minutes}:${seconds})`, timeBonus],
			["FINAL SCORE", finalScore],
		];
		rows.forEach(([label, points], index) => {
			const total = index === rows.length - 1;
			const y = panelTop + 68 + index * 26;
			context.font = `${total ? 15 : 11}px Joystix, monospace`;
			context.fillStyle = total ? "#fff34c" : "#fff";
			context.textAlign = "left";
			context.fillText(String(label), panelLeft + 16, y);
			context.textAlign = "right";
			context.fillText(String(points), scoreRight, y);
		});

		this.renderRank(context, finalScore, panelLeft + 272, panelTop + 102);

		context.textAlign = "center";
		context.fillStyle = "#fff";
		context.font = "9px Joystix, monospace";

		if (this.isPromptVisible)
			context.fillText("[ ENTER ]  CONTINUE", centerX, panelTop + 179);

		context.restore();
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {number} score Final score including both bonuses.
	 * @param {number} x Badge center X.
	 * @param {number} y Badge center Y.
	 */
	renderRank(context, score, x, y) {
		const progress = Math.min(
			1,
			(this.revealTime - RANK_REVEAL_DELAY) / RANK_REVEAL_DURATION,
		);
		const rank = ranks.find(({ minimum }) => score >= minimum);
		if (progress <= 0 || !rank) {
			return;
		}

		const remaining = progress - 1;
		const scale = 1 + 2.7 * remaining ** 3 + 1.7 * remaining ** 2;
		context.save();
		context.globalAlpha *= Math.min(1, progress * 5);
		context.translate(x, y - 12 * remaining ** 2);
		context.scale(scale, scale);
		context.fillStyle = rank.dark;
		context.fillRect(-41, -46, 82, 92);
		context.fillStyle = "#10172b";
		context.fillRect(-39, -44, 78, 88);

		context.textAlign = "center";
		context.textBaseline = "middle";
		context.fillStyle = rank.light;
		context.font = "9px Joystix, monospace";
		context.fillText("RANK", 0, -29);

		const shine = context.createLinearGradient(0, -19, 0, 35);
		shine.addColorStop(0, rank.light);
		shine.addColorStop(1, rank.dark);
		context.fillStyle = shine;
		context.font = "53px Joystix, monospace";
		context.fillText(rank.letter, 0, 8);
		context.restore();
	}
}
