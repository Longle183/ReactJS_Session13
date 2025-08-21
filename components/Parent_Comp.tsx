import React, { Component } from "react";
import Children_Comp from "./Children_Comp";

interface State {
  fullName: string;
}

export default class Parent_Comp extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      fullName: "Nguyễn Văn Nam",
    };
  }

  render() {
    return (
      <div>
        <h3>Họ và tên bên component cha: {this.state.fullName}</h3>
        <Children_Comp fullName={this.state.fullName} />
      </div>
    );
  }
}
