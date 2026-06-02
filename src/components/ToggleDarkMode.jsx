import React from "react";

class ToggleDarkMode extends React.Component {
  constructor(props) {
    super(props);
    this.state = { isDarkMode: false };
  }

  render() {
    return (
      <button onClick={() => this.setState({ isDarkMode: !this.state.isDarkMode })}>
        {this.state.isDarkMode ? "Light Mode" : "Dark Mode"}
      </button>
    );
  }
}

export default ToggleDarkMode;
