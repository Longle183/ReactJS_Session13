import React, { Component } from "react";

interface Props {
  fullName: string;
}

export default class Children_Comp extends Component<Props> {
  render() {
    return (
      <div>
        <h3>Họ và tên bên component con: {this.props.fullName}</h3>
      </div>
    );
  }
}
