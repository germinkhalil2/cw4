import React, { Component } from "react";

class List extends Component {
  getProduceIcon = (name) => {
    const icons = {
      Apple: "🍎",
      Banana: "🍌",
      Carrot: "🥕",
      Broccoli: "🥦",
      Orange: "🍊",
      Spinach: "🥬",
    };

    return icons[name] || "🌿";
  };

  render() {
    return (
      <ul className="produce-list">
        {this.props.items.map((item) => (
          <li key={item.name} className="produce-item">
            <div className="produce-name">
              <span className="produce-icon">
                {this.getProduceIcon(item.name)}
              </span>

              <span>{item.name}</span>
            </div>

            <span
              className={
                item.type === "Fruit"
                  ? "type-badge fruit-badge"
                  : "type-badge vegetable-badge"
              }
            >
              {item.type}
            </span>
          </li>
        ))}
      </ul>
    );
  }
}

export default List;