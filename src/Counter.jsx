import React, { Component } from 'react';

/**
 * Counter
 * Owns one piece of state (count) and increases it when the button is clicked.
 */
class Counter extends Component {
    constructor(props) {
        super(props);
        // State is data this component owns and may change. Starts at 5.
        this.state = { count: 5 };
        // Bind so "this" still refers to the component when React calls the handler
        this.incrementCount = this.incrementCount.bind(this);
    }

    incrementCount() {
        // Never write this.state.count = ... directly; React would not re-render.
        // setState() schedules an update and triggers a re-render.
        // The functional form uses the latest pending state, so rapid clicks
        // are never lost.
        this.setState(previous => ({ count: previous.count + 1 }));
    }

    render() {
        return (
            <div className="card counter">
                <h2>Counter</h2>
                {/* aria-live lets screen readers announce the new count */}
                <p className="count-display" aria-live="polite">
                    Count: {this.state.count}
                </p>
                <button className="btn-primary-custom" onClick={this.incrementCount}>
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;
