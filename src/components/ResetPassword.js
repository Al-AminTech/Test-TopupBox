import React from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import cookie from "react-cookies";

class ResetPassword extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      email: props.location.state.userEmailAddress,
      requestID: props.location.state.requestID,
      history: this.props.history,
      formOtp: "",
      formPassword: "",
      formConfirmPassword: "",
    };

    console.log(this.state.email, this.state.requestID);
    //bind all events
    this.onSubmit = this.onSubmit.bind(this);
    this.onChangeOtp = this.onChangeOtp.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.onChangeConfirmPassword = this.onChangeConfirmPassword.bind(this);
  }

  onChangeOtp = (event) => {
    this.setState({
      formOtp: event.target.value,
    });
  };

  onChangePassword = (event) => {
    this.setState({
      formPassword: event.target.value,
    });
  };

  onChangeConfirmPassword = (event) => {
    this.setState({
      formConfirmPassword: event.target.value,
    });
  };

  onSubmit = (event) => {
    event.preventDefault();
    const id = toast.loading("Please wait...");

    //axios post to sign in
    axios
      .post(
        "http://localhost:8010/proxy/services/api/v2/u1/unicard-users-reset-password",
        {
          otp: this.state.formOtp,
          password: this.state.formPassword,
          requestId: this.state.requestID,
          userEmailAddress: this.state.email,
        }
      )
      .then((res) => {
        console.log(res);
        console.log({
          otp: this.state.formOtp,
          password: this.state.formPassword,
          requestID: this.state.requestID,
          userEmailAddress: this.state.email,
        });
        let iflog = res.data.status == 2000 ? true : false;

        if (iflog) {
          toast.update(id, {
            render: "Successfully reset password",
            type: "success",
            isLoading: false,
          });

          this.props.history.push("/");
        } else {
          toast.update(id, {
            render: "Invalid OTP",
            type: "error",
            isLoading: false,
          });
          setTimeout(() => {
            toast.dismiss(id);
          }, 2000);
        }
      })
      .catch((err) => {
        toast.update(id, {
          render: err,
          type: "error",
          isLoading: false,
        });
        setTimeout(() => {
          toast.dismiss(id);
        }, 2000);
      });
  };

  render() {
    return (
      <div class="">
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <main class="authentication-content">
          <div class="container-fluid">
            <div class="authentication-card">
              <div class="card shadow rounded-0 overflow-hidden">
                <div class="row g-0">
                  <div class="col-lg-6 bg-login d-flex align-items-center justify-content-center">
                    <img
                      src="assets/images/error/login-img.png"
                      class="img-fluid"
                      alt=""
                    />
                  </div>
                  <div class="col-lg-6">
                    <div class="card-body p-4 p-sm-5">
                      <h5 class="card-title">Reset your password?</h5>
                      <p class="card-text mb-5">
                        Enter your OTP to rest password
                      </p>
                      <form
                        class="form-body"
                        onSubmit={(event) => {
                          event.preventDefault();
                          this.onSubmit(event);
                        }}
                      >
                        <div class="row g-3">
                          <div class="col-12">
                            <div class="ms-auto position-relative">
                              <div class="position-absolute top-50 translate-middle-y search-icon px-3">
                                <i class="bi bi-envelope-fill"></i>
                              </div>
                              <input
                                type="text"
                                class="form-control radius-30 ps-5"
                                id="inputEmailAddress"
                                placeholder="Email OTP"
                                required={true}
                                onChange={this.onChangeOtp}
                              />
                            </div>
                          </div>
                          <div class="col-12">
                            <div class="ms-auto position-relative">
                              <div class="position-absolute top-50 translate-middle-y search-icon px-3">
                                <i class="bi bi-envelope-fill"></i>
                              </div>
                              <input
                                type="password"
                                class="form-control radius-30 ps-5"
                                id="inputEmailAddress"
                                placeholder="New Password"
                                required={true}
                                onChange={this.onChangePassword}
                              />
                            </div>
                          </div>
                          <div class="col-12">
                            <div class="ms-auto position-relative">
                              <div class="position-absolute top-50 translate-middle-y search-icon px-3">
                                <i class="bi bi-envelope-fill"></i>
                              </div>
                              <input
                                type="password"
                                class="form-control radius-30 ps-5"
                                id="inputEmailAddress"
                                placeholder="Confirm Password"
                                required={true}
                                onChange={this.onChangeConfirmPassword}
                              />
                            </div>
                          </div>

                          <div class="col-12">
                            <div class="d-grid">
                              <button
                                type="submit"
                                class="btn btn-primary radius-30"
                              >
                                Reset password
                              </button>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  componentDidMount() {}
}

export default ResetPassword;
