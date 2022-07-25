import React from "react";

import { Route, Switch } from "react-router-dom";
import InviteDealer from "./components/inviteDealer";
import Main from "./components/main";
import SideBar from "../Sidebar";
import ViewDealer from "./components/viewDealer";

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
          <Route
            exact
            path="/logical/view-dealers"
            key={12}
            render={(routerProps) => <ViewDealer></ViewDealer>}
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
