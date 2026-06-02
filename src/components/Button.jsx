import React from "react";

class Button extends React.Component {
  constructor(props) {
    super(props);
    this.state = { isOnline: false };
  }

  render() {
    return (
      <button onClick={() => this.setState({ isOnline: !this.state.isOnline })}>
        {this.state.isOnline ? "Offline" : "Online"}
      </button>
    );
  }
}

export default Button;
