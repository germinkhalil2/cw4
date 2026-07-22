import React, { Component } from "react";

class HelloWorld extends Component {
  render() {
    return (
      <section className="welcome-card">
        <div className="welcome-icon">🌱</div>

        <div>
          <h1>Hello World!</h1>
          <p>Welcome to my React produce application.</p>
        </div>
      </section>
    );
  }
}

export default HelloWorld;