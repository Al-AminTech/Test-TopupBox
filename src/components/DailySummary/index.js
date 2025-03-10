/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect } from "react";
import axios from "axios";
import cookie from "react-cookies";
import { ToastContainer, toast } from "react-toastify";
import DatePicker from "react-datepicker";
import { UNIFIED_BASE_URL } from "../webbase";
import { CSVLink } from "react-csv";
const DailySummary = () => {
  const [walletBalance] = useState(cookie.load("walletBalance"));
  const [token] = useState(cookie.load("token"));
  const [vouchers, setVouchers] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [getDealer, setGetDealer] = useState([])
  const [getMerchant, setGetMerchant] = useState([])
    const [dealer, setDealer] = useState('')
    const [merchant, setMerchant] = useState('')
  function makeShortDate(date) {
    const yy = date.getFullYear();
    const mm = date.getMonth() + 1;
    const dd = date.getDate();
    return `${yy}-${mm < 10 ? "0" : ""}${mm}-${dd < 10 ? "0" : ""}${dd}`;
  }

  const getDailyTransactions = async () => {
    const datee = makeShortDate(startDate);
    const yesterday = makeShortDate(endDate);
    const api = "/dealer/daily-summarry-dealer";
    const queryParams = new URLSearchParams();
    if (datee) queryParams.append("startDate", datee);
    if (yesterday) queryParams.append("endDate", yesterday);
    if(dealer && merchant)queryParams.append("merchantId", merchant);
    if(dealer) queryParams.append("dealerId", dealer); //
    try {
      const res = await axios.get(
        `${UNIFIED_BASE_URL}${api}?${queryParams.toString()}`,
        { headers: { authorization: token } }
      );

      if (res.data.status !== "4000") {
        setVouchers(res.data.data);
      }
    } catch (err) {
      toast.error("Error fetching transactions");
      console.error(err);
    }
  };

  useEffect(() => {
    getDailyTransactions();
  }, [startDate,endDate, dealer,merchant]);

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
            setGetMerchant(res.data.data.merchants);
          }
        } catch (err) {
          toast.error("Error fetching transactions");
          console.error(err);
        }
      };
    
      fetchDealerData();
  },[token, dealer])

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "NGN",
  });

  const pageSize = 50;
  const totalPages = Math.ceil(vouchers.length / pageSize);
  const transactionsToDisplay = vouchers.slice(0, pageSize);
  

  return (
    <main className="page-content">
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="page-breadcrumb d-none d-sm-flex align-items-center mb-3">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0 p-0">
            <li className="breadcrumb-item">
              <a href="#">
                <i className="bx bx-home-alt"></i>
              </a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Daily Summary
            </li>
          </ol>
        </nav>
      </div>

      <div className="card">
        <div className="card-body">
          <form className="row">
            <div className="row">
              <div className="col-2">
                <span className="">Start Date:</span>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => {
                    setStartDate(date);
                    // getDailyTransactions();
                  }}
                  maxDate={new Date()}
                />
              </div>
              <div className="col-2">
                <label className="">End Date:</label>
                <DatePicker
                  selected={endDate}
                  onChange={(date) => {
                    setEndDate(date);
                    // getDailyTransactions();
                  }}
                  maxDate={new Date()}
                />
              </div>
              <div className=" mt-4 col-3">
              <CSVLink
                 data={vouchers}
                 filename={"Dailysummary.csv"}
                  target="_blank"
                  >
                                        <button
                                            className="btn btn-primary d-flex"
                                            type="button"
                                            style={{
                                                width: "100%"
                                            }}
                                        >
                                            <div>
                                                <i class="bi bi-cloud-arrow-down-fill"></i>
                                            </div>
                                            <div className="mx-1">Export report as CSV</div>
                                        </button>
            </CSVLink>
              </div>
             <div className=" col-3">
                <label>Select Dealer</label>
                <select className="form-control" value={dealer} onChange={(e) =>{
                  setDealer(e.target.value)
                  setMerchant()
                  } }>
                    <option value={""}> select Dealer</option>
                    {getDealer.map((e) =>{
                        return <option id={e.id} value={e.dealerId}>{e.businessName}</option>
                    })}
                </select>
             </div>
             {dealer &&
                <div className=" mt-3 col-3">
                <label>Select Merchant</label>
                <select className="form-control" value={merchant} onChange={(e) =>setMerchant(e.target.value)}>
                    <option value={""}> select Merchant</option>
                    {getMerchant.map((e) =>{
                        return <option id={e.id} value={e.merchantId}>{e.businessEmail}</option>
                    })}
                </select>
             </div>
             }
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Face value</th>
                  <th>Discounted Amount</th>
                  <th>Amount Debited</th>
                  <th>Network</th>
                  <th>Account id</th>
                  <th>Dealer ID</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {transactionsToDisplay.length !== 0 ? (
                  transactionsToDisplay.map((e, index) => (
                    <tr key={index}>
                      <td>{formatter.format(e?.faceValue)}</td>
                      <td>{formatter.format(e?.discountedAmount)}</td>
                      <td>{formatter.format(e?.amountDebited)}</td>
                      <td>{e?.network}</td>
                      <td>{e?.accountid}</td>
                      <td>{e?.dealerId}</td>
                      <td>
                        {e.transDate
                          ? new Date(e.transDate).toLocaleString()
                          : "N/A"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No Record.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DailySummary;
