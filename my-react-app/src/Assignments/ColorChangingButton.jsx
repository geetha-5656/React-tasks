import  React, { Component } from "react";

export class ColorChangingButton extends Component {

  constructor(props){
      super(props);
      this.state = {isPrimary :true};
      }

  handleClick =() => {
    this.setState(state => ({
      isPrimary: !state.isPrimary
    }));
  }
  
  render() {
    const btnClass = this.state.isPrimary ? 'btn-primary' : 'btn-danger';

    return(
      <div className="container-fluid mt-6" style={{ minHeight: '80vh', padding: '50px 0',width:'500px' }}>
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <h2>Dynamic Button</h2>
            <p className="mb-4">Click The Button to change color! </p>

            <button
              className={`btn ${btnClass} btn-lg`}
              onClick={this.handleClick}
            >
              {this.state.isPrimary ? 'Primary Button' : 'Danger Button'}
            </button>

            <div className="mt-3 alert alert-light">
              Current state: <strong>{this.state.isPrimary ? 'Blue' : 'Red'}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }
    
  
}

export default ColorChangingButton


