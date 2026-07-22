import React, { Component } from "react";
import List from "./List";
import { Dropdown, DropdownButton } from "react-bootstrap";

class FilteredList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      search: "",
      type: "All",
    };
  }

  onSearch = (event) => {
    this.setState({
      search: event.target.value.toLowerCase(),
    });
  };

  onFilter = (eventKey) => {
    this.setState({
      type: eventKey,
    });
  };

  filterItem = (item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(this.state.search);

    const matchesType =
      this.state.type === "All" ||
      item.type === this.state.type;

    return matchesSearch && matchesType;
  };

  render() {
    const filteredItems = this.props.items.filter(this.filterItem);

    return (
      <section className="card produce-card">
        <div className="section-heading">
          <div className="heading-icon green-icon">◆</div>
          <h2>Produce List</h2>
        </div>

        <div className="filter-controls">
          <div className="search-container">
            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search produce..."
              value={this.state.search}
              onChange={this.onSearch}
            />
          </div>

          <DropdownButton
            className="filter-dropdown"
            title={`Filter: ${this.state.type}`}
            onSelect={this.onFilter}
          >
            <Dropdown.Item eventKey="All">All</Dropdown.Item>
            <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
            <Dropdown.Item eventKey="Vegetable">
              Vegetables
            </Dropdown.Item>
          </DropdownButton>
        </div>

        {filteredItems.length > 0 ? (
          <List items={filteredItems} />
        ) : (
          <p className="no-results">No produce items found.</p>
        )}
      </section>
    );
  }
}

export default FilteredList;