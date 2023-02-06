import React from "react";

import { Route, Switch } from "react-router-dom";
import InviteDealer from "./components/inviteDealer";
import Main from "./components/main";
import UploadHistory from "./components/UploadHistory";
import ViewDealer from "./components/viewDealer";
import VouchersB from "./components/vouchers_B";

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
        <Switch>
          <Route
            exact
            path="/logical"
            key={1}
            render={(routerProps) => <Main></Main>}
          />
          <Route
            exact
            path="/logical/invite-dealer"
            key={2}
            render={(routerProps) => <InviteDealer></InviteDealer>}
          />
          <Route
            exact
            path="/logical/view-dealers"
            key={3}
            render={(routerProps) => <ViewDealer></ViewDealer>}
          />
          <Route
            exact
            path="/logical/upload-history"
            key={4}
            render={(routerProps) => <UploadHistory></UploadHistory>}
          />
          <Route
            exact
            path="/logical/purchase-history"
            key={5}
            render={(routerProps) => <VouchersB></VouchersB>}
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
