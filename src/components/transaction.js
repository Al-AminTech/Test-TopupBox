import React from "react";
import DatePicker from "react-datepicker";
import { toast, ToastContainer } from "react-toastify";
import "react-datepicker/dist/react-datepicker.css";
import { UNIFIED_BASE_URL, WEB_BASE_URL } from "./webbase";
import axios from "axios";
import cookie from "react-cookies";
import { CSVLink } from "react-csv";

class Transaction extends React.Component {
  constructor() {
    super();
    this.state = {
      someKey: "someValue",
      startDate: new Date(),
      endDate: new Date(),
      token: cookie.load("tokenAdmin"),
      fromDate: this.makeShortDate(new Date()),
      toDate: this.makeShortDate(new Date()),
      transactions: [],
      dataByDate: {},
      currentPage: 1,
      dealerId: "topupbox",
      product: "Enterprise",
      dealers: [],
    };
    //binding this to event-handler functions
    this.setStartDate = this.setStartDate.bind(this);
    this.setEndDate = this.setEndDate.bind(this);
    this.getEnterpriseReport = this.getEnterpriseReport.bind(this);
    this.getLogicalReport = this.getLogicalReport.bind(this);
    this.getUnicardReport = this.getUnicardReport.bind(this);
    this.reduceTransactions = this.reduceTransactions.bind(this);
    this.makeShortDate = this.makeShortDate.bind(this);
    this.getDealersList = this.getDealersList.bind(this);
  }

  makeShortDate(datew) {
    datew = new Date(datew);
    let yy = datew.getFullYear();
    let mm = datew.getMonth();
    let dd = datew.getDate();
    let shortDate = `${yy}/${mm < 10 ? 0 : ""}${mm + 1}/${dd < 10 ? 0 : ""
      }${dd}`;
    return shortDate;
  }
  setStartDate(date) {
    this.setState({
      startDate: date,
    });
  }

  setEndDate(date) {
    this.setState({
      endDate: date,
    });
  }


  reduceTransactions(transactions) {
    const dataByDate = transactions.reduce((accumulator, transaction) => {
      const date = transaction.requestDate.split("T")[0];
      const amount = transaction.amount;
      if (!accumulator[date]) {
        accumulator[date] = 0;
      }
      accumulator[date] += amount;
      return accumulator;
    }, {});
    this.setState({ dataByDate });
  }


  //function to call custom report API for Enterprise
  getEnterpriseReport() {
    let api = "";
    const today = new Date();
    let datee = this.makeShortDate(this.state.endDate);
    let yesterday = "";
    yesterday = this.makeShortDate(this.state.startDate)

    api = "/dealer/dealer-custom-report";

    axios
      .get(UNIFIED_BASE_URL + api + "?startDate=" +
        yesterday.split('/').join('-') +
        "&endDate=" +
        datee.split('/').join('-') + "&offSet=0&page=1000&network=&dealerId=" + this.state.dealerId, {
        headers: {
          authorization: this.state.token,
        },
      })
      .then((res) => {
        console.log(res.data)
        if (res.data.description === "No data available") {
        }
        else {
          // const trans = res.data.data.data.reverse();
          this.setState({ transactions: res.data.data.reverse() });
          this.reduceTransactions(res.data.data.reverse());
        }
      })
      .catch((err) => {
        toast.error("Error fetching transactions");
        console.log(err)
      });
  }

  componentDidMount() {
    this.getEnterpriseReport()
    this.getDealersList();
  }

  getDealersList() {
    axios
      .get(UNIFIED_BASE_URL + "/manage/get-dealer", {
        headers: {
          authorization: this.state.token,
        },
      })
      .then((res) => {
        console.log(res.data);
        this.setState({
          dealers: res.data.data,
        });
      })
      .catch((err) => {
        console.log(err);
      });
  }

  //function to call custom report API for Logical
  getLogicalReport() {
  }

  //function to call custom report API for Unicard
  getUnicardReport() {
  }
  handleSelectChange = (event) => {
    
    const selectedDealerId = event.target.value;
    this.setState({ dealerId: selectedDealerId });
    this.props.onChangeRole(selectedDealerId);
  };
  componentDidUpdate(prevProps, prevState) {
    if (prevState.dealerId !== this.state.dealerId) {
      this.getEnterpriseReport();
    }
  }
  render() {
    var formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "NGN",
    });

    const pageSize = 50;
    let totalPages = 0;
    if (this.state.transactions.length !== 0) {
      totalPages = Math.ceil(this.state.transactions.length / pageSize);
    }

    const handlePageChange = (page) => {
      this.setState({ currentPage: page });
    }

    let transactionsToDisplay = this.state.transactions.slice((this.state.currentPage - 1) * pageSize, this.state.currentPage * pageSize);
    //console.log(transactionsToDisplay)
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
                  Transactions
                </li>
              </ol>
            </nav>
          </div>
          <div className="ms-auto">
            <div className="btn-group">
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <form className="row">
              <div className="row">
                <div className="col-3">
                  <label className="form-label">Product</label>
                  <select
                    className="form-select "
                    aria-label="Default select example"
                    value={this.state.product}
                    onChange={(event) => this.props.onChangeRole(event)}
                  >
                    <option selected="">Select Product</option>
                    <option value="Enterprise">Enterprise</option>
                    {/* <option value="Logical">Logical</option> */}
                    <option value="Unicard">Unicard</option>
                  </select>
                </div>
                <div className="col-3">
                  <label className="form-label">Dealer:</label>
                  <select
                    className="form-select "
                    aria-label="Default select example"
                    value={this.state.dealerId}
                    onChange={this.handleSelectChange}
                  >
                    <option selected="">Select Dealer</option>
                     {
                       this.state.dealers.map((dealer, index) => (
                        <option value={dealer.dealerId}>{dealer.businessName}</option>
                      ))
                    }
                  </select>
                </div>
                <div className="col-3">
                  <label className="form-label">From:</label>
                  <DatePicker
                    selected={this.state.startDate}
                    onSelect={(date) =>{ 
                      this.setStartDate(date)
                      this.getEnterpriseReport()
                      }}
                    onChange={(date) => {
                      this.setStartDate(date)
                      this.getEnterpriseReport()
                      }}
                  />
                </div>
                <div className="col-3">
                  <label className="form-label">To:</label>
                  <DatePicker
                    selected={this.state.startDate}
                    onSelect={(date) => {
                      this.setEndDate(date)
                      this.getEnterpriseReport()
                      }}
                    onChange={(date) => {
                      this.setEndDate(date)
                      this.getEnterpriseReport()
                      }}
                  />
                </div>

              </div>
              <div className="row mt-2">
                <div className="col-3">
                  <label className="form-label">Transaction Status</label>
                  <select
                    className="form-select "
                    aria-label="Default select example"
                    value={this.props.formRole}
                    onChange={(event) => this.props.onChangeRole(event)}
                  >
                    <option selected=""> Select Status</option>
                    <option value="1">All</option>
                    <option value="2">Success</option>
                    <option value="3">Failed</option>
                  </select>
                </div>
                <div className="col-3">
                  <CSVLink
                    data={this.state.transactions}
                    filename={"Topupbox Admin Report.csv"}
                    target="_blank"
                  >
                    <button
                      className="btn btn-primary d-flex"
                      type="button"
                      style={{
                        width: "100%",
                        marginTop: "26px"
                      }}
                    >
                      <div>
                        <i class="bi bi-cloud-arrow-down-fill"></i>
                      </div>
                      <div className="mx-1">Export report as CSV</div>
                    </button>
                  </CSVLink>
                </div>
                <div className="col-3">
                  <CSVLink
                    data={this.state.transactions}
                    filename={"Topupbox Admin Report.csv"}
                    target="_blank"
                  >
                    <button
                      className="btn btn-primary d-flex"
                      type="button"
                      style={{
                        width: "100%",
                        marginTop: "26px"
                      }}
                    >
                      <div>
                        <i class="bi bi-cloud-arrow-down-fill"></i>
                      </div>
                      <div className="mx-1">Export report as CSV</div>
                    </button>
                  </CSVLink>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-header py-3">
            <div className="row g-3">
              <div className="col-lg-3 col-md-6 me-auto">
                <div className="ms-auto position-relative">
                  <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                    <i className="bi bi-search"></i>
                  </div>
                  <input
                    className="form-control ps-5"
                    type="text"
                    placeholder="Search Payment"
                  />
                </div>
              </div>

              <div className="col-lg-2 col-6 col-md-3">
                <select className="form-select">
                  <option>Show 10</option>
                  <option>Show 30</option>
                  <option>Show 50</option>
                </select>
              </div>
            </div>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table
                id="example"
                class="table table-striped table-bordered"
                style={{ width: "100%" }}
              >
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Dealer ID</th>
                    <th>Network</th>
                    <th>Beneficiary</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Current Balance</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionsToDisplay.length !== 0 ? (
                    transactionsToDisplay.map((voucher, index) => (
                      <tr key={index}>
                        <td>{index + 1}- ({voucher.id})</td>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <div className="product-info">
                              <h6 className="product-name mb-1">
                                {voucher.dealerId}
                              </h6>
                            </div>
                          </div>
                        </td>
                        <td>
                        {voucher?.networkId == '1'? 'MTN':
                          voucher?.networkId == '2'?'Glo':voucher?.networkId == '3'?'9mobile':voucher?.networkId == '4'?'Airtel':'' }
                        </td>
                        <td>{voucher?.beneficiary}</td>
                        <td>{formatter.format(voucher.amount)}</td>
                        <td>{voucher.requestType}</td>
                        <td>
                          {voucher.requestDate !== undefined
                            ? voucher.requestDate.split("T")[0]
                            : 0}
                        </td>
                        <td>{formatter.format(voucher.newBalance)}</td>
                        <td>{voucher.statusMessage}</td>
                      </tr>
                    ))
                  ) : (
                    <tr colSpan="7">
                      <td>No Transaction Record.</td>
                    </tr>
                  )}
                </tbody>
              </table>
              <div style={{
                overflowX: "scroll",
              }}>
                <nav class="float-end mt-3">
                  <ul class="pagination">
                    {Array.from(Array(totalPages), (e, i) => {
                      let pageNumber = i + 1;
                      return (
                        <li class={"page-item " + this.state.currentPage == pageNumber && "active"}>
                          <a class="page-link" href="/2"
                            style={{
                              backgroundColor: this.state.currentPage == pageNumber ? "#0d6efd" : "",
                              color: this.state.currentPage == pageNumber ? "#fff" : ""
                            }}
                            onClick={
                              (e) => {
                                e.preventDefault();
                                this.setState({
                                  currentPage: pageNumber
                                })
                              }
                            }
                          >
                            {pageNumber}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </main >
    );
  }
}

export default Transaction;
