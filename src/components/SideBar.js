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
            <a
              href="/transactions"
              className=""
            >
              <div className="parent-icon">
                <i className="bi bi-credit-card-fill"></i>
              </div>
              <div className="menu-title">Transactions</div>
            </a>
            <ul className="submenu"></ul>
          </li>
          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="has-arrow"
            >
              <div className="parent-icon">
                <i className="bi bi-credit-card-fill"></i>
              </div>
              <div className="menu-title">Logical</div>
            </a>
            <ul className="submenu">
              <li>
                <a href="/logical/upload-history">
                  <i className="bi bi-circle"></i>
                  Upload History
                </a>
              </li>
              <li>
                <a href="/logical/purchase-history">
                  <i className="bi bi-circle"></i>
                  Purchase History
                </a>
              </li>

            </ul>
          </li>
          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="has-arrow"
            >
              <div className="parent-icon">
                <i className="bi bi-credit-card-fill"></i>
              </div>
              <div className="menu-title">Enterprise</div>
            </a>
            <ul className="submenu">
              <li>
                <a href="/enterprise/failed-transactions">
                  <i className="bi bi-circle"></i>
                  Failed Transactions
                </a>
              </li>
              <li>
                <a href="/enterprise/switch-ratio">
                  <i className="bi bi-circle"></i>
                  Switch and Ratio
                </a>
              </li>
            </ul>
          </li>
          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="has-arrow"
            >
              <div className="parent-icon">
                <i className="bi bi-person-fill"></i>
              </div>
              <div className="menu-title">Manage Dealers</div>
            </a>
            <ul className="submenu"><li>
              <a href="/logical/invite-dealer">
                <i className="bi bi-circle"></i>
                Invite Dealer
              </a>
            </li>
              <li>
                <a href="/logical/invite-merchant">
                  <i className="bi bi-circle"></i>
                  Invite Merchant
                </a>
              </li>
              <li>
                <a href="/logical/view-dealers">
                  <i className="bi bi-circle"></i>
                  View Dealers
                </a>
              </li></ul>
          </li>
          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="has-arrow"
            >
              <div className="parent-icon">
                <i className="bi bi-credit-card-fill"></i>
              </div>
              <div className="menu-title">Mobile App and Cliq</div>
            </a>
            <ul className="submenu">
              <li>
                <a href="/mobile/users">
                  <i className="bi bi-circle"></i>
                  List of Users
                </a>
              </li>
              <li>
                <a href="/mobile/transactions">
                  <i className="bi bi-circle"></i>
                  Transactions
                </a>
              </li>
              <li>
                <a href="/mobile/create-merchant">
                  <i className="bi bi-circle"></i>
                  Create Merchant
                </a>
              </li>
            </ul>
          </li>
          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="has-arrow"
            >
              <div className="parent-icon">
                <i className="bi bi-credit-card-fill"></i>
              </div>
              <div className="menu-title">USSD</div>
            </a>
            <ul className="submenu">
              <li>
                <a href="/ussd/users">
                  <i className="bi bi-circle"></i>
                  List of Users
                </a>
              </li>
              <li>
                <a href="/ussd/transactions">
                  <i className="bi bi-circle"></i>
                  Transactions
                </a>
              </li>
            </ul>
          </li>
          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="has-arrow"
            >
              <div className="parent-icon">
                <i className="bi bi-person-fill"></i>
              </div>
              <div className="menu-title">Manage Users</div>
            </a>
            <ul className="submenu">
              <li>
                <a href="/users">
                  <i className="bi bi-circle"></i>
                  Invite Admin
                </a>
              </li>
              <li>
                <a href="/view-users">
                  <i className="bi bi-circle"></i>
                  View Admin
                </a>
              </li>
            </ul>
          </li>

          <li>
            <a
              href="void(0)"
              onClick={(e) => {
                e.preventDefault();
              }}
              className=""
            >
              <div className="parent-icon">
                <i className="bi bi-gear-fill"></i>
              </div>
              <div className="menu-title">API Documentation</div>
            </a>
            <ul className="submenu"></ul>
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
