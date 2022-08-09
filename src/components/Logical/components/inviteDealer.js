import React from "react";
import { toast, ToastContainer } from "react-toastify";
import { WEB_BASE_URL } from "../../webbase";
import cookie from "react-cookies";

class InviteDealer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      businessEmail: "",
      dealerId: "",
      token: cookie.load("tokenAdmin"),
    };
  }

  onSubmit = (event) => {
    event.preventDefault();
    const id = toast.loading("Please wait...");
    const { businessEmail, businessName } = this.state;
    const { history } = this.props;
    const data = {
      bussinessEmail: businessEmail,
      bussinessName: this.state.dealerId,
      bussinessAlias: "",
    };
    console.log(data);
    fetch(WEB_BASE_URL + "/api/v2/w3/invite-dealer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: this.state.token,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        if (res.status == 2000) {
          toast.update(id, {
            render: "Successfully Invited Dealer",
            type: "success",
            isLoading: false,
          });
          this.props.navigate("/logical/view-dealers");
        } else {
          toast.update(id, {
            render: res.data.message,
            type: "error",
            isLoading: false,
          });
          this.props.navigate("/logical/view-dealers");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  render() {
    return (
      <main className="page-content">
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
        <div className="page-breadcrumb d-none d-sm-flex align-items-center mb-3">
          <div className="ps-3">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb mb-0 p-0">
                <li className="breadcrumb-item">
                  <a href="javascript:;">
                    <i className="bx bx-home-alt"></i>
                  </a>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Invite Dealer to Logical
                </li>
              </ol>
            </nav>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <form
              autocomplete="off"
              class="row g-3"
              onSubmit={(event) => {
                this.onSubmit(event);
              }}
            >
              <div class="col-6">
                <label class="form-label">Dealer Id</label>
                <input
                  type="text"
                  name="dealerId"
                  class="form-control"
                  style={{ borderRadius: "17px" }}
                  value={this.state.dealerId}
                  onChange={(event) => {
                    this.setState({ dealerId: event.target.value });
                  }}
                  required
                />
              </div>

              <div class="col-6">
                <label class="form-label">Business Email</label>
                <input
                  type="email"
                  name="businessEmail"
                  class="form-control"
                  style={{ borderRadius: "17px" }}
                  value={this.state.businessEmail}
                  onChange={(event) => {
                    this.setState({
                      businessEmail: event.target.value,
                    });
                  }}
                  required
                />
              </div>

              <div class="text-start">
                <input
                  type="submit"
                  class="btn btn-primary px-4"
                  value="Invite Dealer"
                />
              </div>
              {/* <AuthModal
                title="Enter Authenticator Code"
                id="AuthModal"
                formPin={this.state.Pin}
                setPin={this.setPin}
                onSubmit={this.onSubmit}
              ></AuthModal> */}
            </form>
          </div>
        </div>
      </main>
    );
  }

  componentDidMount() {}
}

export default InviteDealer;
