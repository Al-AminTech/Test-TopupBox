import React from "react";

class Voucheritem extends React.Component {
  constructor() {
    super();
    this.state = {
      someKey: "someValue",
    };
  }

  render() {
    return (
      <div
        className="col-sm card mx-2 py-3 px-4 "
        style={{ background: "#f7f8fa" }}
      >
        <h3 className="item">Unicard</h3>

        <div style={{ marginTop: 10 + "px" }}>
          <h6 className="item">Serial:</h6>
          <h6 className="item">Pin:</h6>
          <h6 className="item">Date:</h6>
        </div>
        <span class="breadcrumb-item active" style={{ fontSize: 12 }}>
          Printed Voucher are responsibility of the customer, protect your pin.
        </span>
        <span
          class=""
          style={{
            fontSize: 15,
            fontWeight: "bold",
            marginTop: 10 + "px",
            textAlign: "right",
          }}
        >
          TopUpBox
        </span>
      </div>
    );
  }

  componentDidMount() {
    this.setState({
      someKey: "otherValue",
    });
  }
}

export default Voucheritem;
