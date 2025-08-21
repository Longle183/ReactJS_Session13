import React, { Component } from "react";

// Định nghĩa interface cho 1 Todo
interface Todo {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  created_at: Date;
}

// Định nghĩa state
interface State {
  todos: Todo[];
}

export default class Todolist extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      todos: [
        {
          id: 1,
          name: "Thiết kế giao diện Header",
          assign: "Nguyễn Văn A",
          status: false,
          created_at: new Date(),
        },
        {
          id: 2,
          name: "Thiết kế giao diện Footer",
          assign: "Nguyễn Văn B",
          status: true,
          created_at: new Date(),
        },
      ],
    };
  }

  formatDate = (date: Date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const seconds = String(d.getSeconds()).padStart(2, "0");
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  };

  render() {
    const { todos } = this.state;

    return (
      <div>
        <h2>Danh sách công việc</h2>
        <table border={1} cellPadding={8} cellSpacing={0}>
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên công việc</th>
              <th>Người thực hiện</th>
              <th>Trạng thái</th>
              <th>Thời gian tạo</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo, index) => (
              <tr key={todo.id}>
                <td>{index + 1}</td>
                <td>{todo.name}</td>
                <td>{todo.assign}</td>
                <td>
                  {todo.status ? (
                    <span style={{ color: "green" }}>Hoàn thành</span>
                  ) : (
                    <span style={{ color: "red" }}>Chưa hoàn thành</span>
                  )}
                </td>
                <td>{this.formatDate(todo.created_at)}</td>
                <td>
                  <button>Sửa</button>
                  <button>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
