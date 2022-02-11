import React from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

class VerifyEmail extends React.Component {
  constructor() {
    super();
    this.state = {
      someKey: "someValue",
      otp: "",
      transactionPin: "",
    };

    //bind functionsToOverrideByDerivedClasses
    this.onOtpChange = this.onOtpChange.bind(this);
    this.onTransactionPinChange = this.onTransactionPinChange.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
  }

  //on OtpChange
  onOtpChange = (e) => {
    this.setState({
      otp: e.target.value,
    });
  };

  //on TransactionPinChange
  onTransactionPinChange = (e) => {
    this.setState({
      transactionPin: e.target.value,
    });
  };

  //onsubmit

  onSubmit = (event) => {
    event.preventDefault();
    const id = toast.loading("Please wait...");
    //axios post to sign in
    axios
      .post(
        "https://sandbox-api.topupbox.com/services/api/v2/u1/unicardUsersVerify-email",
        {
          otp: this.state.otp,
          requestId: this.props.requestId,
          userEmailAddress: this.props.userEmailAddress,
        }
      )
      .then((res) => {
        if (res.data.success) {
          toast.update(id, {
            render: "Successfully Verified",
            type: "success",
            isLoading: false,
          });
        }
      })
      .catch((err) => {
        toast.update(id, {
          render: "Invalid Credentials",
          type: "error",
          isLoading: false,
        });
      });
  };

  render() {
    return (
      <div>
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
        <main className="authentication-content">
          <div className="container-fluid">
            <div className="authentication-card">
              <div className="card shadow rounded-0 overflow-hidden">
                <div className="row g-0">
                  <div className="col-lg-6 bg-login d-flex align-items-center justify-content-center">
                    <img
                      src="assets/images/error/login-img.png"
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                  <div className="col-lg-6">
                    <div className="card-body p-4 p-sm-5">
                      <h5 className="card-title">Verify Email</h5>
                      <p className="card-text mb-5">Register to get started!</p>
                      <form
                        className="form-body"
                        onSubmit={(event) => {
                          event.preventDefault();
                          this.onSubmit(event);
                        }}
                      >
                        <div className="row g-3">
                          <div className="col-12 ">
                            <div className="ms-auto position-relative">
                              <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                <i className="bi bi-lock-fill"></i>
                              </div>
                              <input
                                type="text"
                                className="form-control radius-30 ps-5"
                                id="inputMerchantName"
                                placeholder="Enter Pin Sent to Your Mail"
                                onChange={this.onOtpChange}
                                value={this.state.otp}
                                required
                              />
                            </div>
                          </div>
                          <div className="col-12 ">
                            <div className="ms-auto position-relative">
                              <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                <i className="bi bi-lock-fill"></i>
                              </div>
                              <input
                                type="text"
                                className="form-control radius-30 ps-5"
                                id="inputMerchantName"
                                placeholder="Set New Transaction Pin"
                                onChange={this.onTransactionPinChange}
                                value={this.state.transactionPin}
                                required
                              />
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="d-grid">
                              <button
                                type="submit"
                                className="btn btn-primary radius-30"
                              >
                                Sign Up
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

  componentDidMount() {
    this.setState({
      someKey: "otherValue",
    });
  }
}

export default VerifyEmail;
