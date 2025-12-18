import  React, { Component } from "react";

class ContactUs extends Component {
  state = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    errors: {}
  };

  validate = () => {
    const errors = {};
    const { firstName, lastName, email, phone } = this.state;

    if (firstName.length < 3)
      errors.firstName = "FirstName should have atleast 3 chars";

    if (lastName.length < 1)
      errors.lastName = "lastName should have atleast 1 char";

    if (!email.includes("@"))
      errors.email = "Email should contain @";

    if (phone.length !== 10)
      errors.phone = "Phn num should have 10 number";

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  };

  handleChange = (e) => {
    this.setState(
      { [e.target.name]: e.target.value },
      this.validate
    );
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.validate()) {
      alert("Form Submitted Successfully ✅");
    }
  };

  render() {
    const { firstName, lastName, email, phone, errors } = this.state;

    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-12 ">
            <h3 className="text-center mb-4">ContactUs</h3>

            <form onSubmit={this.handleSubmit}>
              {/* First Name */}
              <div className="mb-3 position-relative ">
                <input size={40}
                  type="text"
                  className="form-control"
                  placeholder="Enter your firstName"
                  name="firstName"
                  value={firstName}
                  onChange={this.handleChange}
                />
                {!errors.firstName && firstName && (
                  <span className="position-absolute top-50 end-0 translate-middle-y text-success">
                    ✔
                  </span>
                )}
                {errors.firstName && (
                  <small className="text-danger">
                    {errors.firstName}
                  </small>
                )}
              </div>

              {/* Last Name */}
              <div className="mb-3 position-relative">
                <input size={40}
                  type="text"
                  className="form-control"
                  placeholder="Enter your lastName"
                  name="lastName"
                  value={lastName}
                  onChange={this.handleChange}
                />
                {!errors.lastName && lastName && (
                  <span className="position-absolute top-50 end-0 translate-middle-y text-success">
                    ✔
                  </span>
                )}
                {errors.lastName && (
                  <small className="text-danger">
                    {errors.lastName}
                  </small>
                )}
              </div>

              {/* Email */}
              <div className="mb-3 position-relative">
                <input size={40}
                  type="text"
                  className="form-control"
                  placeholder="Enter your email"
                  name="email"
                  value={email}
                  onChange={this.handleChange}
                />
                {!errors.email && email && (
                  <span className="position-absolute top-50 end-0 translate-middle-y text-success">
                    ✔
                  </span>
                )}
                {errors.email && (
                  <small className="text-danger">
                    {errors.email}
                  </small>
                )}
              </div>

              {/* Phone */}
              <div className="mb-3 position-relative">
                <input size={40}
                  type="text"
                  className="form-control"
                  placeholder="Enter your phone"
                  name="phone"
                  value={phone}
                  onChange={this.handleChange}
                />
                {!errors.phone && phone && (
                  <span className="position-absolute top-50 end-0 translate-middle-y text-success">
                    ✔
                  </span>
                )}
                {errors.phone && (
                  <small className="text-danger">
                    {errors.phone}
                  </small>
                )}
              </div>

              <div className="text-center">
                <button className="btn btn-primary">
                  Submit
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    );
  }
}

export default ContactUs;
