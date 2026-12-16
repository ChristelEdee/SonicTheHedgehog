import State from "./State.js";

/**
 * States are only created as needed, to save memory, reduce clean-up bugs and
 * increase speed due to garbage collection taking longer with more data in memory.
 *
 * States are added with a string identifier and a State object.
 *
 * const stateMachine = new StateMachine();
 *
 * stateMachine.add('main-menu', new MainMenuState());
 * stateMachine.add('play', new PlayState());
 * stateMachine.add('game-over', new GameOverState());
 *
 * stateMachine.change('MainMenuState', {});
 *
 * Arguments passed into the change() function after the state name will
 * be forwarded to the enter() function of the state being changed to.
 *
 * State identifiers should be the lower-case kebab-case version of
 * the state object without the 'State' suffix.
 * ex. 'main-menu' identifies a state object of type MainMenuState.
 */
export default class StateMachine {
	/** @type {Map<string, State<unknown>>} */
	states = new Map();

	/** @type {State<unknown> | undefined} */
	currentState;

	/** @type {State<unknown> | undefined} */
	suspendedState;

	/**
	 * Opens an overlay while keeping the gameplay state alive.
	 * @param {string} stateName Overlay state identifier.
	 * @param {unknown} props Overlay transition data.
	 */
	pause(stateName, props) {
		const overlay = this.states.get(stateName);
		if (!overlay || !this.currentState || this.suspendedState) {
			return;
		}
		this.suspendedState = this.currentState;
		this.currentState = overlay;
		overlay.enter(props);
	}

	/** Closes the overlay and restores the exact state instance. */
	resume() {
		if (!this.suspendedState) {
			return;
		}
		this.currentState?.exit();
		this.currentState = this.suspendedState;
		this.suspendedState = undefined;
	}

	/** Registers a state under its transition name.
	 * @param {string} stateName State transition name.
	 * @param {State<unknown>} state State instance.
	 * @returns {void}
	 */
	add(stateName, state) {
		this.states.set(stateName, state);
	}

	/** Changes to a registered state.
	 * @param {string} stateName State transition name.
	 * @param {unknown} [stateContext={}] Transition data.
	 * @returns {void}
	 */
	change(stateName, stateContext = {}) {
		if (this.currentState) {
			this.currentState.exit();
		}
		this.suspendedState?.exit();
		this.suspendedState = undefined;

		const nextState = this.states.get(stateName);

		if (!nextState) {
			throw new Error(`Unknown state: ${stateName}`);
		}

		this.currentState = nextState;
		this.currentState.enter(stateContext);
	}

	/** Updates the selected state.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		if (!this.currentState) {
			throw new Error("A state must be selected before updating.");
		}

		this.currentState.update(dt);
	}

	/** Renders the selected state.
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (!this.currentState) {
			throw new Error("A state must be selected before rendering.");
		}

		this.currentState.render(context);
	}
}
