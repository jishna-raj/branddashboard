import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered, faBell, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Dropdown from 'react-bootstrap/Dropdown';
import { IoMdLogOut } from "react-icons/io";
import { MdAccountCircle } from "react-icons/md";
import { CiMoneyBill } from "react-icons/ci";
import { CiSettings } from "react-icons/ci";

function Header() {
    return (
        <div className="header p-3 p-md-2 d-flex flex-column flex-md-row justify-content-between align-items-center border-bottom bg-light">

            <div className='d-flex align-items-center mb-3 mb-md-0 w-100 w-md-auto'>
                <FontAwesomeIcon
                    icon={faBarsStaggered}
                    className='me-3 ms-3 ms-lg-4 me-lg-4 text-secondary d-none d-md-block'
                />

                <div className="search d-flex align-items-center position-relative w-100" style={{ maxWidth: '400px' }}>
                    <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="position-absolute ms-3 text-muted"
                    />
                    <input
                        type="text"
                        placeholder="Search"
                        className="form-control ps-5 w-100"
                        style={{ borderRadius: "10px" }}
                    />
                </div>
            </div>


            <div className="profile d-flex justify-content-between justify-content-md-end align-items-center w-100 w-md-auto">

                <FontAwesomeIcon
                    icon={faBarsStaggered}
                    className='me-3 text-secondary d-md-none'
                />


                <FontAwesomeIcon
                    icon={faBell}
                    className='me-3 text-secondary'
                />

                <div className="profile-info d-flex align-items-center ms-2 me-3">
                    <div className="img-container position-relative me-2">
                        <Dropdown>
                            <Dropdown.Toggle variant='light' id="dropdown-basic" className="p-0 border-0 bg-transparent">
                                <div className="position-relative">
                                    <img
                                        src="https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFufGVufDB8fDB8fHww"
                                        alt="user"
                                        className="rounded-circle"
                                        style={{
                                            height: "30px",
                                            width: "30px",
                                            objectFit: "cover"
                                        }}
                                    />
                                    <span className="dot position-absolute bottom-0 end-0 rounded-circle border border-2 border-white"
                                        style={{
                                            width: "8px",
                                            height: "8px"
                                        }}></span>
                                </div>
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1" className='text-muted'><MdAccountCircle className='me-2' />Account</Dropdown.Item>
                                <Dropdown.Item href="#/action-2" className='text-muted'><CiMoneyBill className='me-2' />Billing</Dropdown.Item>
                                <Dropdown.Item href="#/action-3" className='text-muted'> <CiSettings className='me-2' />Settings</Dropdown.Item>
                                <Dropdown.Item href="#/action-4" className='text-danger'> <IoMdLogOut className='me-2' /> Logout</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>







                    </div>

                    <div className="name d-none d-md-block" style={{ lineHeight: "1.2" }}>
                        <h6 className="mb-0 fw-semibold" style={{ fontSize: "0.875rem" }}>Pamela Cain</h6>
                        <small className='text-secondary' style={{ fontSize: "0.75rem" }}>pamela@dyson.com</small>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header;