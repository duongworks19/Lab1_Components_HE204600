import React from "react";
import avatar from "../assets/hero.png";

const name = "Nguyen Nghia Huong Duong";
const id = "HE204600";
const class_id = "SE2004 - NJ";

class Heading extends React.Component {
  render() {
    return (
      <>
        <img src={avatar} alt="Avatar" />
        <h1>{name}</h1>
        <p>ID: {id}</p>
        <p>Class: {class_id}</p>
      </>
    );
  }
}

export default Heading;
