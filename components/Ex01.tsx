import React, { Component } from "react";

interface State {
  fullName: string;
}

export default class Ex01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      fullName: "Nguyễn Minh Sơn",
    };
  }

  render() {
    return (
      <div>
        <h2>
          Họ và tên: {this.state.fullName}
        </h2>
      </div>
    );
  }
}
