import React, { Component } from "react";

class ToggleButton extends Component {
  constructor() {
    super();
    this.state = {
      isOn: false
    };
  }

  toggle = () => {
    this.setState({
      isOn: !this.state.isOn
    });
  };

  render() {
    return (
      <>
      <h3 className="text-center">Click the Button to Turn On and Turn Off</h3>
      <button
        onClick={this.toggle}
        className={`btn ${this.state.isOn ? "btn-success" : "btn-danger"}`}
      >
        {this.state.isOn ? "ON" : "OFF"}
      </button>
      </>
    );
  }
}

export default ToggleButton;
