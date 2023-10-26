import React from "react";
import Modal from "./modal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import cookie from "react-cookies";
import { CLIQ_BASE_URL, WEB_BASE_URL } from "../../webbase";

class WhiteLabelRequests extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            userEmail: cookie.load("user"),
            token: cookie.load("token"),
            users: [],
        };
        console.log(this.state.token);
        this.onInviteUser = this.onInviteUser.bind(this);
        this.getUsers = this.getUsers.bind(this);
        this.onChangeRole = this.onChangeRole.bind(this);
        this.onFundUser = this.onFundUser.bind(this);
    }

    onInviteUser(event) {
        event.preventDefault();
        if (this.state.formEmail !== "" && this.state.formRole !== "") {
            toast.success("User Role Edited!!!");
        } else {
            toast.error("User Role Edit failed!!!");
        }
    }

    onFundUser(amount, user) {
        //event.preventDefault();
        const id = toast.loading("Please wait...");
        const data = {
            "amount": amount,
            "beneficiaryUsername": user
        };
        console.log(data);
        fetch(WEB_BASE_URL + "/admin/direct-funding", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: this.state.token,
            },
            body: JSON.stringify(data),
        })
            .then((res) => res.json())
            .then((res) => {
                console.log(res);
                if (res.status === "2000") {
                    toast.update(id, {
                        render: "Successfully funded User",
                        type: "success",
                        isLoading: false,
                    });
                    this.props.navigate("/");
                } else {
                    toast.update(id, {
                        render: res.description,
                        type: "error",
                        isLoading: false,
                    });
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }

    //get all users
    getUsers() {
        axios
            .get(WEB_BASE_URL + "/admin/all-mobile-request", {
                headers: {
                    authorization: this.state.token,
                },
            })
            .then((res) => {
                this.setState({
                    users: res.data.data.data,
                });
            })
            .catch((err) => {
                console.log(err);
            });
    }

    //set state for formRole
    onChangeRole(event) { }

    componentDidMount() {
        this.getUsers();
    }

    render() {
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
                                    WhiteLabels
                                </li>
                            </ol>
                        </nav>
                    </div>

                </div>
                <div className="card">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <h5 className="mb-0">All Requests for Mobile App</h5>
                            <form className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-search"></i>
                                </div>
                                <input
                                    className="form-control ps-5"
                                    type="text"
                                    placeholder="search"
                                />
                            </form>
                        </div>
                        <div className="table-responsive mt-3">
                            <table className="table align-middle">
                                <thead className="table-secondary">
                                    <tr>
                                        <th>S/N</th>
                                        <th>Email</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {this.state.users?.map((user, index) => (
                                        <>
                                            <tr key={index}>
                                                <td>{index + 1}</td>
                                                <td>{user?.emailAddress}</td>
                                                <td>{user?.status}</td>
                                                <td>
                                                    <div className="table-actions d-flex align-items-center gap-3 fs-6">
                                                        <a
                                                            href="/"
                                                            className="text-success"
                                                            title="Approve Requests"
                                                            onClick={
                                                                (e) => {
                                                                    e.preventDefault();
                                                                    this.onFundUser(user?.amount, user?.emailAddress);
                                                                }
                                                            }
                                                        >
                                                            Approve
                                                        </a>
                                                    </div>
                                                </td>
                                            </tr>
                                            <Modal
                                                title="Fund User"
                                                id={"editModal" + index}
                                                buttonText="Add funds"
                                                onSubmit={this.onFundUser}
                                                onChangeEmail={this.onChangeEmail}
                                                onChangeRole={this.onChangeRole}
                                                formEmail={user?.emailAddress}
                                            ></Modal>
                                        </>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        );
    }
}

export default WhiteLabelRequests;
