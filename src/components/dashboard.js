import React from "react";
import Header from "./header";
import Main from "./main";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import SideBar from "./Sidebar";
import Transaction from "./transaction";
import Profile from "./profile";
import Users from "./users";
import Fund from "./fund";
import Support from "./support";
import WalletHistory from "./WalletHistory";
import TransferFund from "./transferFund";
import EditTransactionPin from "./EditTransactionPin";
import Vouchers from "./vouchers";
import GenerateVoucher from "./generateVoucher";
import CreateUser from "./CreateUser";
import cookie from "react-cookies";
import InviteAgent from "./InviteAgent";
import FundWalletReq from "./fundWalletReq";
import Logical from "./Logical/logical";
import SignIn from "./signIn";

class Dashboard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: "",
      token: "",
    };
  }

  componentDidMount() {
    const user = cookie.load("userAdmin");
    const token = cookie.load("tokenAdmin");

    if (!user || !token) {
      console.log(user);
      this.setState({
        user: undefined,
      });
      return;
    } else {
      console.log(user);
    }
  }

  render() {
    return this.state.user === undefined ? (
      <SignIn {...this.props} />
    ) : (
      <div>
        <Header></Header>
        <SideBar></SideBar>
        <Switch>
          <Route
            exact
            path="/"
            key={1}
            render={(routerProps) => <Main></Main>}
          />
          <Route
            path="/logical"
            key={2}
            render={(routerProps) => <Logical></Logical>}
          />
        </Switch>
      </div>
    );
  }
}

export default Dashboard;
