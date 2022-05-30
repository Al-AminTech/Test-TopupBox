import React from "react";

import { Route, Switch } from "react-router-dom";
import InviteDealer from "./components/inviteDealer";
import Main from "./components/main";
import SideBar from "../Sidebar";

class Logical extends React.Component {
  constructor() {
    super();
    this.state = {
      someKey: "someValue",
    };
  }

  render() {
    return (
      <div>
        <SideBar></SideBar>
        <Switch>
          <Route
            exact
            path="/logical"
            key={6}
            render={(routerProps) => <Main></Main>}
          />
          <Route
            exact
            path="/logical/invite-dealer"
            key={11}
            render={(routerProps) => <InviteDealer></InviteDealer>}
          />
        </Switch>
      </div>
    );
  }

  componentDidMount() {
    this.setState({
      someKey: "otherValue",
    });
  }
}

export default Logical;
