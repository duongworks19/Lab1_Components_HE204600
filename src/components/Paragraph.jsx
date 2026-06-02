import React from "react";
import Button from "./Button";

const major = "Computer Science";
const hobbies = ["Reading", "Swimming", "Coding"];

class Paragraph extends React.Component {
  constructor(props) {
    super(props);
    this.state = { likeCount: 0 };
  }

  render() {
    return (
      <>
        <p>Major: {major}</p>
        <ul><Button /></ul>
        <button onClick={() => this.setState({ likeCount: this.state.likeCount + 1 })}>
          Like
        </button>
        <p>Likes: {this.state.likeCount}</p>
        <ul>
          {hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </>
    );
  }
}

export default Paragraph;
