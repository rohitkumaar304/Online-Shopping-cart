import React from "react";
import { NavLink } from "react-router-dom";

const Header = ({ cartAllProduct }) => {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12 bg-success d-flex justify-content-between px-5 align-items-center py-3">

                    <ul className="d-flex gap-5 align-items-center m-0 p-0">
                        <NavLink
                            to="/"
                            className="list-unstyled text-warning p-0 pointer text-decoration-none"
                        >
                            HOME
                        </NavLink>
                        <NavLink
                            to="/About"onDragStart={''}
                            className="list-unstyled text-warning p-0 pointer text-decoration-none"
                        >
                            ABOUT
                        </NavLink>


                    </ul>

                    <div className="text-center flex-grow-1">
                        <h1 className="text-warning m-0">MegaMart</h1>
                    </div>

                    <ul className="d-flex gap-5 align-items-center m-0 p-0">


                        <NavLink to="/cart" className="list-unstyled text-light p-0 pointer position-relative">
                            <i className="fa-solid fa-cart-shopping fs-3"></i>
                            <span
                                className="count rounded-pill text-dark position-absolute top-0 start-100 translate-middle"
                                style={{
                                    backgroundColor: "orange",
                                    transform: "translate(50%, -50%)",
                                }}
                            >
                                {cartAllProduct?.length}
                            </span>
                        </NavLink>
                        <NavLink
                            to="/login"
                            className="list-unstyled text-light p-0 pointer text-decoration-none">
                         <h3> <i class="fa-solid fa-arrow-right-to-bracket"></i></h3>

                        </NavLink>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Header;
