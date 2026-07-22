import React, { Component } from "react";

class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 5,
    };
  }

  incrementCount = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  resetCount = () => {
    this.setState({
      count: 5,
    });
  };

  render() {
    return (
      <section className="card counter-card">
        <div className="section-heading">
          <div className="heading-icon purple-icon">▥</div>

          <div>
            <h2>Counter</h2>
            <p>Click the buttons to change the count.</p>
          </div>
        </div>

        <div className="counter-content">
          <div className="count-circle">
            {this.state.count}
          </div>

          <div className="button-group">
            <button
              className="increment-button"
              onClick={this.incrementCount}
            >
              ↗ Increment
            </button>

            <button
              className="reset-button"
              onClick={this.resetCount}
            >
              ↺ Reset
            </button>
          </div>
        </div>
      </section>
    );
  }
}

export default Counter;