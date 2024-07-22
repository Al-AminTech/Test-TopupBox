import axios from "axios";
import React from "react";
import DatePicker from "react-datepicker";
import cookie from "react-cookies";
import "react-datepicker/dist/react-datepicker.css";
import { WEB_BASE_URL, VAS_BASE_URL, UNIFIED_BASE_URL } from "../../webbase";

class Transaction extends React.Component {
  constructor() {
    super();
    this.state = {
      someKey: "someValue",
      startDate: new Date(),
      endDate: new Date(),
      fromDate: this.makeShortDate(new Date()),
      toDate: this.makeShortDate(new Date()),
      transactions: [],
      fundingHistory: [],
      users:[],
      marchantList:[],
      merchantEmail:'topupbox',
      merchantId: "",
      selectedDealer:'topupbox',
      token: cookie.load("token"),
    };
    //binding this to event-handler functions
    this.setStartDate = this.setStartDate.bind(this);
    this.setEndDate = this.setEndDate.bind(this);
    this.getTransactions = this.getTransactions.bind(this);
    this.getMerchant = this.getMerchant.bind(this);
   
  }
  setStartDate(date) {
    this.setState({
      startDate: date,
    });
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
  //write a funtion to get the transactions
  getTransactions() {
    axios
      .get(VAS_BASE_URL + "/bills/custom-report?endDate="+this.makeShortDate(this.state.endDate).split('/').join('-') +"&startDate="+this.makeShortDate(this.state.startDate).split('/').join('-') +"&merchantEmail="+this.state.merchantEmail+"&product&statusCode=200", {
        headers: {
          authorization: this.state.token,
        },
      })
      .then((res) => {
        console.log(res.data);
        //check if data isnt null
        if (res.data.data !== null) {
          this.setState({
            transactions: res.data.data,
            // fundingHistory: res.data.data.data2,
          });
        }
        else {

          this.setState({
            transactions: [],
          });
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }

  getMerchant() {
    axios
        .post(UNIFIED_BASE_URL + "/onboarding/all-merchants", {},{
            headers: {
                authorization: this.state.token,
            },
        })
        .then((res) => {

            this.setState({marchantList: res.data.data.data });
        })
        .catch((err) => { console.log(UNIFIED_BASE_URL + " " + err); })
}

  setEndDate(date) {
    this.setState({
      endDate: date,
    });
  }
  handleSelectChange = (event) => {
    const selectedBusinessEmail = event.target.value;
      this.setState({
        merchantEmail: selectedBusinessEmail
      });
      
  };
  componentDidUpdate(prevProps, prevState ) {
    // Check if merchantEmail has changed
    if (prevState.merchantEmail !== this.state.merchantEmail || prevState.endDate !== this.state.endDate || prevState.startDate !== this.state.startDate) {
      this.getTransactions();
    }
  }
  componentDidMount() {
    this.getTransactions();
    this.getMerchant() }

  render() {
    return (
      <main className="page-content">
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
          
        </div>

        {/* <div className="card">
          <div className="card-body">
            <form className="row">
              <div className="row">
                <div className="col-6">
                  <label className="form-label">Transaction Date:</label>
                  <DatePicker
                    selected={this.state.startDate}
                    onSelect={(date) => this.setStartDate(date)}
                    onChange={(date) => this.setStartDate(date)}
                  />
                </div>
                <div className="col-4">
                  <label className="form-label">Transaction Type</label>
                  <select
                    className="form-select "
                    aria-label="Default select example"
                    value={this.props.formRole}
                    onChange={(event) => this.props.onChangeRole(event)}
                  >
                    <option selected=""> Select Status</option>
                    <option value="1">All</option>
                    <option value="2">Used</option>
                    <option value="3">Unused</option>
                  </select>
                </div>
              </div>
              <div className="row">
                <div className="col-4">
                  <button
                    style={{ marginTop: 29 }}
                    className="btn btn-primary d-flex"
                  >
                    <div>
                      <i class="bi bi-cloud-arrow-down-fill"></i>
                    </div>
                    <div className="mx-3">Download Report</div>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div> */}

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
              <div className="col-3">
                   {/* <label className="form-label">Select merchant:</label> */}
                                  
                   <select
                    className="form-select "
                     required
                     aria-label="Default select example"
                     onChange={this.handleSelectChange}
                     >
                                     <option value="">Select marchant</option>
                                     {this.state.marchantList.map((e) =>{
                                        return <option value={e.businessEmail} key={e.id}>{e.businessName}</option>
                                     })}
                    </select>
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
          <div className=" row m-3">
          <div className="col-3">
                  <p className="form-label">From:</p>
                  <DatePicker
                    selected={this.state.startDate}
                    onSelect={(date) =>{ 
                      this.setStartDate(date)
                      
                      }}
                    onChange={(date) => {
                      this.setStartDate(date)
                      }}
                  />
                </div>
                <div className="col-3">
                  <p className="form-label">To:</p>
                  <DatePicker
                    selected={this.state.endDate}
                    onSelect={(date) => {
                      this.setEndDate(date)
                      
                      }}
                    onChange={(date) => {
                      this.setEndDate(date)
                      
                      }}
                  />
                </div>
               
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table
                id="example"
                class="table table-striped table-bordered"
                style={{ width: "100%" }}
              >
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Type</th>
                    <th>Transaction date</th>
                    {/* <th>Network</th> */}
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    this.state.transactions.map((transaction, index) => (
                      <tr key={index}>
                        <td>{transaction?.id}</td>
                        <td>{transaction?.narration?.split("/")[3]}</td>
                        <td>{transaction?.transType == "C" ? "Credit" : "Debit"}</td>
                        <td>{transaction?.createdDate.split("T")[0]}</td>
                        {/* <td>{transaction?.network}</td> */}
                        <td>NGN {transaction?.amount}</td>
                      </tr>
                    ))
                  }
                  <tr></tr>
                </tbody>
              </table>
            </div>
            {/* <nav class="float-end mt-3">
              <ul class="pagination">
                <li class="page-item disabled">
                  <a class="page-link" href="#">
                    Previous
                  </a>
                </li>
                <li class="page-item active">
                  <a class="page-link" href="#">
                    1
                  </a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="#">
                    2
                  </a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="#">
                    3
                  </a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="#">
                    Next
                  </a>
                </li>
              </ul>
            </nav> */}
          </div>
        </div>
      </main>
    );
  }

}

export default Transaction;
