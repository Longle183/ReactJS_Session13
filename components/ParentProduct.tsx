import React, { Component } from "react";
import ChildrenProduct from "./ChildrenProduct";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface State {
  product: Product;
}

export default class ParentProduct extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Bưởi ba roi",
        price: 12000,
        quantity: 6,
      },
    };
  }

  render() {
    const { id, name, price, quantity } = this.state.product;

    return (
      <div>
        <ChildrenProduct
          id={id}
          name={name}
          price={price}
          quantity={quantity}
        />
      </div>
    );
  }
}
