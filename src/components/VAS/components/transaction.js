import React, { useState, useEffect } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import cookie from "react-cookies";
import "react-datepicker/dist/react-datepicker.css";
import { VAS_BASE_URL, UNIFIED_BASE_URL } from "../../webbase";
import { ToastContainer, toast } from "react-toastify";
const Transaction = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [transactions, setTransactions] = useState([]);
  const [marchantList, setMarchantList] = useState([]);
  const [merchantEmail, setMerchantEmail] = useState("topupbox");
  const [getDealer, setGetDealer] = useState([])
  const [dealer, setDealer] = useState('')
  const token = cookie.load("token");

  const makeShortDate = (date) => {
    date = new Date(date);
    const yy = date.getFullYear();
    const mm = date.getMonth() + 1;
    const dd = date.getDate();
    return `${yy}/${mm < 10 ? "0" : ""}${mm}/${dd < 10 ? "0" : ""}${dd}`;
  };

  const getTransactions = () => {
    const url = `${VAS_BASE_URL}/bills/custom-report?endDate=${makeShortDate(endDate).split('/').join('-')}&startDate=${makeShortDate(startDate).split('/').join('-')}&merchantEmail=${merchantEmail}&product&statusCode=200`;

    axios
      .get(url, {
        headers: { authorization: token },
      })
      .then((res) => {
        setTransactions(res.data.data || []);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  // const getMerchant = () => {
  //   axios
  //     .post(
  //       `${UNIFIED_BASE_URL}/onboarding/all-merchants`,
  //       {},
  //       {
  //         headers: { authorization: token },
  //       }
  //     )
  //     .then((res) => {
  //       setMarchantList(res.data.data.data || []);
  //     })
  //     .catch((err) => {
  //       console.error(`${UNIFIED_BASE_URL} ${err}`);
  //     });
  // };

  const handleSelectChange = (event) => {
    setMerchantEmail(event.target.value);
  };

  useEffect(() =>{
    const fetchDealerData = async () => {
        try {
          const res = await axios.get(
            `${UNIFIED_BASE_URL}/manage/get-dealer`,
            { headers: { authorization: token } }
          );
    
          if (res.data.status !== "4000") {
            setGetDealer(res.data.data);
          }
        } catch (err) {
          toast.error("Error fetching transactions");
          console.error(err);
        }
      };
    
      fetchDealerData();
  },[token])

  useEffect(() =>{
    const fetchDealerData = async () => {
        try {
          const res = await axios.get(
            `${UNIFIED_BASE_URL}/onboarding/stp-users?dealerId=` + dealer,
            { headers: { authorization: token } }
          );
    
          if (res.data.status !== "4000") {
            setMarchantList(res.data.data.merchants);
          }
        } catch (err) {
          toast.error("Error fetching transactions");
          console.error(err);
        }
      };
    
      fetchDealerData();
  },[token, dealer])

  useEffect(() => {
    getTransactions();
    // getMerchant();
  }, []);

  useEffect(() => {
    getTransactions();
  }, [merchantEmail, startDate, endDate]);

  return (
    <main className="page-content">
      <div className="page-breadcrumb d-none d-sm-flex align-items-center mb-3">
        <div className="ps-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 p-0">
              <li className="breadcrumb-item">
                <a href="#">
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
            <div className=" col-3">
                
                <select className="form-select" value={dealer} onChange={(e) =>{
                  setDealer(e.target.value)
                  setMerchantEmail()
                  } }>
                    <option value={""}> select Dealer</option>
                    {getDealer.map((e) =>{
                        return <option id={e.id} value={e.dealerId}>{e.businessName}</option>
                    })}
                </select>
             </div>
             {dealer && 
              <div className="col-3">
              <select
                className="form-select"
                required
                aria-label="Select merchant"
                onChange={handleSelectChange}
              >
                <option value="">Select merchant</option>
                {marchantList.map((e) => (
                  <option value={e.businessEmail} key={e.id}>
                    {e.businessEmail}
                  </option>
                ))}
              </select>
            </div>
             }
           
            <div className="col-lg-2 col-6 col-md-3">
              <select className="form-select">
                <option>Show 10</option>
                <option>Show 30</option>
                <option>Show 50</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="row m-3">
          <div className="col-3">
            <p className="form-label">From:</p>
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
            />
          </div>
          <div className="col-3">
            <p className="form-label">To:</p>
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
            />
          </div>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table
              id="example"
              className="table table-striped table-bordered"
              style={{ width: "100%" }}
            >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Type</th>
                  <th>Transaction date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={index}>
                    <td>{transaction?.id}</td>
                    <td>{transaction?.narration?.split("/")[3]}</td>
                    <td>
                      {transaction?.transType === "C" ? "Credit" : "Debit"}
                    </td>
                    <td>{transaction?.createdDate.split("T")[0]}</td>
                    <td>NGN {transaction?.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Transaction;
