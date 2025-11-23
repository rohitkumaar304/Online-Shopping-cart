import React from "react";
import { NavLink } from "react-router-dom";

const Header = ({ cartAllProduct, user, onLogout }) => {
    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            onLogout();
        }
    };

    return (
        <div className="header-container">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12 header-navbar">
                        {/* Left Navigation */}
                        <div className="header-left">
                            <NavLink
                                to="/"
                                className={({ isActive }) => 
                                    `nav-link-item ${isActive ? 'active' : ''}`
                                }
                            >
                                <i className="fa-solid fa-house me-2"></i>
                                <span>HOME</span>
                            </NavLink>
                            <NavLink
                                to="/About"
                                className={({ isActive }) => 
                                    `nav-link-item ${isActive ? 'active' : ''}`
                                }
                            >
                                <i className="fa-solid fa-info-circle me-2"></i>
                                <span>ABOUT</span>
                            </NavLink>
                        </div>

                        {/* Center Logo */}
                        <div className="header-center">
                            <NavLink to="/" className="logo-link">
                                <h1 className="logo-text">
                                    <i className="fa-solid fa-store me-2"></i>
                                    MegaMart
                                </h1>
                            </NavLink>
                        </div>

                        {/* Right Actions */}
                        <div className="header-right">
                            {/* Cart Icon */}
                            <NavLink 
                                to="/cart" 
                                className={({ isActive }) => 
                                    `cart-icon-wrapper ${isActive ? 'active' : ''}`
                                }
                            >
                                <i className="fa-solid fa-cart-shopping"></i>
                                {cartAllProduct?.length > 0 && (
                                    <span className="cart-badge">
                                        {cartAllProduct.length}
                                    </span>
                                )}
                            </NavLink>
                            
                            {/* User Section */}
                            {user ? (
                                <div className="user-section">
                                    <div className="user-info">
                                        <div className="user-avatar">
                                            <i className="fa-solid fa-user"></i>
                                        </div>
                                        <span className="username-text">
                                            {user.username || user.email}
                                        </span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="logout-btn"
                                        title="Logout"
                                    >
                                        <i className="fa-solid fa-right-from-bracket"></i>
                                        <span className="logout-text">Logout</span>
                                    </button>
                                </div>
                            ) : (
                                <div className="auth-buttons">
                                    <NavLink
                                        to="/login"
                                        className={({ isActive }) => 
                                            `auth-btn login-btn ${isActive ? 'active' : ''}`
                                        }
                                    >
                                        <i className="fa-solid fa-sign-in-alt me-2"></i>
                                        <span>Login</span>
                                    </NavLink>
                                    <NavLink
                                        to="/register"
                                        className={({ isActive }) => 
                                            `auth-btn register-btn ${isActive ? 'active' : ''}`
                                        }
                                    >
                                        <i className="fa-solid fa-user-plus me-2"></i>
                                        <span>Sign Up</span>
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
