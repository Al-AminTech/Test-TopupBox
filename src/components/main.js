import React from "react";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Voucheritem from "./voucheritem";
import { WEB_BASE_URL } from "./webbase";
import cookie from "react-cookies";
import { ToastContainer, toast } from "react-toastify";

class Main extends React.Component {
  constructor() {
    super();
    this.state = {
      token: cookie.load("token"),
      businessName: cookie.load("businessName"),
      vouchers: [],
    };
    this.getVouchers = this.getVouchers.bind(this);
  }

  getVouchers = () => {
    const id = toast.loading("Please wait...");
    axios
      .get(WEB_BASE_URL + "/api/v2/u1/pin-manager", {
        headers: {
          authorization: this.state.token,
        },
      })
      .then((res) => {
        res.data.data.reverse();
        this.setState({ vouchers: res.data.data });
        toast.dismiss(id);
      })
      .catch((err) => {
        toast.update(id, {
          render: "" + err,
          type: "error",
          isLoading: false,
        });
      });
  };
  componentDidMount() {
    this.getVouchers();
  }

  render() {
    return (
      <div className="page-content">
        <div className="row row-cols-1 row-cols-lg-2 row-cols-xl-2 row-cols-xxl-4">
          <div className="col">
            <div className="card overflow-hidden radius-10">
              <div className="card-body">
                <div className="d-flex align-items-stretch justify-content-between overflow-hidden">
                  <div className="w-50">
                    <p>Wallet Balance</p>
                    <h4 className="">8,542</h4>
                  </div>
                  <div className="w-50">
                    <p className="mb-3 float-end text-success">
                      + 16% <i className="bi bi-arrow-up"></i>
                    </p>
                    <div id="chart1"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card overflow-hidden radius-10">
              <div className="card-body">
                <div className="d-flex align-items-stretch justify-content-between overflow-hidden">
                  <div className="w-50">
                    <p>Unicard Used</p>
                    <h4 className="">12.5M</h4>
                  </div>
                  <div className="w-50">
                    <p className="mb-3 float-end text-danger">
                      - 3.4% <i className="bi bi-arrow-down"></i>
                    </p>
                    <div id="chart2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card overflow-hidden radius-10">
              <div className="card-body">
                <div className="d-flex align-items-stretch justify-content-between overflow-hidden">
                  <div className="w-50">
                    <p>Revenue</p>
                    <h4 className="">$64.5K</h4>
                  </div>
                  <div className="w-50">
                    <p className="mb-3 float-end text-success">
                      + 24% <i className="bi bi-arrow-up"></i>
                    </p>
                    <div id="chart3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card overflow-hidden radius-10">
              <div className="card-body">
                <div className="d-flex align-items-stretch justify-content-between overflow-hidden">
                  <div className="w-50">
                    <p>Unicard Printed</p>
                    <h4 className="">8K</h4>
                  </div>
                  <div className="w-50">
                    <p className="mb-3 float-end text-success">
                      + 8.2% <i className="bi bi-arrow-up"></i>
                    </p>
                    <div id="chart4"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12 col-lg-12 col-xl-12 d-flex">
            <div className="card radius-10 w-100">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <h6 className="mb-0">Recent Vouchers</h6>
                  <div className="fs-5 ms-auto dropdown">
                    <div
                      className="dropdown-toggle dropdown-toggle-nocaret cursor-pointer"
                      data-bs-toggle="dropdown"
                    >
                      <i className="bi bi-three-dots"></i>
                    </div>
                    <ul className="dropdown-menu">
                      <li>
                        <a className="dropdown-item" href="#">
                          Action
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Another action
                        </a>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Something else here
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="table-responsive mt-2">
                  <table className="table align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Batch ID</th>
                        <th>Description</th>
                        <th>Unit Quantity</th>
                        <th>Price</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {this.state.vouchers.map((voucher) => (
                        <tr>
                          <td>{voucher.id}</td>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              <div className="product-info">
                                <h6 className="product-name mb-1">
                                  {voucher.description}
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>{voucher.unit}</td>
                          <td>{voucher.value}</td>
                          <td>{voucher.dateCreated.split("T")[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Main;
