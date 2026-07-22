import React, { Component } from "react";
import "./App.css";

import HelloWorld from "./components/HelloWorld";
import Counter from "./components/Counter";
import FilteredList from "./components/FilteredList";

const produce = [
  { name: "Apple", type: "Fruit" },
  { name: "Banana", type: "Fruit" },
  { name: "Carrot", type: "Vegetable" },
  { name: "Broccoli", type: "Vegetable" },
  { name: "Orange", type: "Fruit" },
  { name: "Spinach", type: "Vegetable" },
];

class App extends Component {
  render() {
    return (
      <div className="app">
        <header className="top-header">
          <div className="header-content">
            <div className="brand">
              <span className="brand-icon">🧺</span>
              <span>My Produce App</span>
            </div>

            <p>🌿 Eat fresh. Live healthy.</p>
          </div>
        </header>

        <main className="app-container">
          <HelloWorld />
          <Counter />
          <FilteredList items={produce} />
        </main>

        <footer className="footer">
          Built with React and React Bootstrap
        </footer>
      </div>
    );
  }
}

export default App;