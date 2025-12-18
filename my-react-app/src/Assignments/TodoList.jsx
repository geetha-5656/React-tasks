import  React, { Component } from "react";
class TodoList extends Component{
  constructor(props){
    super(props);

    this.state = {
      todos: [], //Empty arrray to store todos
      newTodo:'' // empty string for input field
    };
  }

  // add Todo
  addTodo = (e)=>{
   e.preventDefault();
   if (this.state.newTodo.trim()!== ''){
    this.setState(prevState =>({
     todos:[...prevState.todos,this.state.newTodo],
     newTodo: ''
    }));
   }
  }

  // remove todo
  removeTodo = (index)=>{
    this.setState(prevState =>({
      todos: prevState.todos.filter((_,i)=>i!==index)
    }));
  }

  handleChange =(e) =>{
    this.setState({newTodo:e.target.value});
  }
  render() {
  return (
    <div className="container d-flex align-items-center min-vh-100 ">
      <div className="row justify-content-center w-100">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h1 className="h3 mb-0 text-center">Todo List</h1>
            </div>
            <div className="card-body">
              <form onSubmit={this.addTodo} className="mb-4">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={this.state.newTodo}
                    onChange={this.handleChange}
                    placeholder="Enter a todo"
                  />
                  <button type="submit" className="btn btn-primary btn-lg">Add</button>
                </div>
              </form>

              {/* Todo List */}
              <ul className="list-group">
                {this.state.todos.map((todo, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between align-items-center py-3">
                    <span className="fw-bold">{todo}</span>
                    <button
                      className="btn btn-danger"
                      onClick={() => this.removeTodo(index)}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
}
export default TodoList;




