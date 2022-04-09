import React from "react";
import cookie from "react-cookies";

class SideBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      someKey: "someValue",
    };
  }

  handleSignOut = () => {
    cookie.remove("user");
    this.props.history.push("/signIn");
  };

  render() {
    return (
      <aside className="sidebar-wrapper bg-white" data-simplebar="true">
        <div className="sidebar-header bg-white">
          <div>
            <img
              src="assets/images/logo-icon.png"
              className="logo-icon"
              alt="logo icon"
            />
          </div>
          <div>
            <img
              src="assets/images/llogo2.png"
              className="logo-text"
              style={{ maxWidth: "150px", padding: "10px" }}
              alt="logo text"
            />
          </div>
          <div className="toggle-icon ms-auto">
            {" "}
            <i className="bi bi-list"></i>
          </div>
        </div>

        <ul className="metismenu" id="menu">
          <li>
            <a href="/">
              <div className="parent-icon">
                <i className="bi bi-house-fill"></i>
              </div>
              <div className="menu-title">Dashboard</div>
            </a>
          </li>
          <li>
            <a href="/transactions">
              <div className="parent-icon">
                <i className="bi bi-credit-card-fill"></i>
              </div>
              <div className="menu-title">Transactions</div>
            </a>
          </li>

          <li>
            <a className="has-arrow" href="javascript:;">
              <div className="parent-icon">
                <i className="bi bi-receipt"></i>
              </div>
              <div className="menu-title">Manage Voucher</div>
            </a>
            <ul>
              <li>
                <a href="/generate-voucher">
                  <i className="bi bi-circle"></i>Generate Voucher
                </a>
              </li>
              <li>
                <a href="/vouchers">
                  <i className="bi bi-circle"></i> View Vouchers
                </a>
              </li>
            </ul>
          </li>

          <li>
            <a className="has-arrow" href="javascript:;">
              <div className="parent-icon">
                <i className="bi bi-wallet-fill"></i>
              </div>
              <div className="menu-title">Manage Wallet</div>
            </a>
            <ul>
              <li>
                <a href="/fund">
                  <i className="bi bi-circle"></i>Fund Wallet
                </a>
              </li>
              <li>
                <a href="/fund-wallet-req">
                  <i className="bi bi-circle"></i>Fund Wallet Requests
                </a>
              </li>
              <li>
                <a href="/transfer-fund">
                  <i className="bi bi-circle"></i>Transfer Fund
                </a>
              </li>
              <li>
                <a href="/wallet-history">
                  <i className="bi bi-circle"></i>Wallet History
                </a>
              </li>
            </ul>
          </li>
          <li>
            <a className="has-arrow" href="javascript:;">
              <div className="parent-icon">
                <i className="bi bi-person-lines-fill"></i>
              </div>
              <div className="menu-title">Manage Users</div>
            </a>
            <ul>
              <li>
                <a href="/create-users">
                  <i className="bi bi-circle"></i>Invite User
                </a>
              </li>
              <li>
                <a href="/invite-agents">
                  <i className="bi bi-circle"></i>Invite Agents
                </a>
              </li>
              <li>
                <a href="/users">
                  <i className="bi bi-circle"></i>Manage Users
                </a>
              </li>
            </ul>
          </li>

          <li>
            <a className="has-arrow" href="javascript:;">
              <div className="parent-icon">
                <i className="bi bi-gear-fill"></i>
              </div>
              <div className="menu-title">Settings</div>
            </a>
            <ul>
              <li>
                <a href="/profile">
                  <i className="bi bi-circle"></i>View Profile
                </a>
              </li>

              <li>
                <a href="/edit-transaction-pin">
                  <i className="bi bi-circle"></i>Reset Transaction Pin
                </a>
              </li>
            </ul>
          </li>

          <li>
            <a href="/support">
              <div className="parent-icon">
                <i className="bi bi-telephone-fill"></i>
              </div>
              <div className="menu-title">Support</div>
            </a>
          </li>
          <li>
            <a
              href="/logout"
              onClick={(e) => {
                e.preventDefault();
                this.handleSignOut();
              }}
            >
              <div className="parent-icon">
                <i className="bi bi-lock-fill"></i>
              </div>
              <div className="menu-title">Logout</div>
            </a>
          </li>
        </ul>

        <div class="breadcrumb-item active px-4 mt-4 pt-4 mb-4">
          Copyright © 2022 TopUpBox. All rights reserved.
        </div>
      </aside>
    );
  }

  componentDidMount() {
    this.setState({
      someKey: "otherValue",
    });
  }
}

export default SideBar;
