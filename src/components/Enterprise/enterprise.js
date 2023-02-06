import React from "react";

import { Route, Switch } from "react-router-dom";
import FailedTransactions from "./components/failedTransactions";
import SwitchRatio from "./components/switchRatio";

class Enterprise extends React.Component {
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
                        path="/enterprise/failed-transactions"
                        key={4}
                        render={(routerProps) => <FailedTransactions></FailedTransactions>}
                    />
                    <Route
                        exact
                        path="/enterprise/switch-ratio"
                        key={5}
                        render={(routerProps) => <SwitchRatio></SwitchRatio>}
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

export default Enterprise;
