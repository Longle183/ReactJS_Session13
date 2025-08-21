import React, { Component } from "react";

interface Props {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default class ChildrenProduct extends Component<Props> {
  render() {
    const { id, name, price, quantity } = this.props;

    return (
      <div>
        <h3>Dữ liệu trong component con</h3>
        <p>Id: {id}</p>
        <p>Product name: {name}</p>
        <p>Price: {price.toLocaleString()} đ</p>
        <p>Quantity: {quantity}</p>
      </div>
    );
  }
}
