import { useState } from "react";
import { NavLink } from "react-router-dom";
import { DEPARTMENTS } from "../../utils/constants";
import cartStyles from "./CartButton.module.css";

/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const [apiError] = useState(false);
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand p-1 fs-2" href="/">
          <img
            src="/359sports_logo.svg"
            width="72"
            height="72"
            className="p-1"
          ></img>
          359sports
        </a>
        <ul
          className="navbar-nav position-absolute start-50 translate-middle-x mb-2
  mb-lg-0"
        >
          {DEPARTMENTS.map((department, key) => (
            <li key={key} className="nav-item">
              <NavLink
                className="nav-link fs-3"
                to={`/departments/${department}`}
              >
                {department}
              </NavLink>
            </li>
          ))}
        </ul>
        <NavLink to="/wishlist">
          <i className="bi bi-heart"></i>
        </NavLink>
        <div className="ms-auto">
          <NavLink to="/cart" className={cartStyles.button}>
            Cart
        <div className="ms-auto d-flex align-items-center">
          <NavLink
            to="/Wishlist"
            className={cartStyles.cartIcon}
            style={{ marginLeft: "1rem" }}
          >
            <i className="bi bi-heart"></i>
          </NavLink>
          <div className="ms-auto">
            <NavLink to="/cart" className={cartStyles.cartIcon}>
              <i className="bi bi-cart3"></i>
            </NavLink>
          </div>
        </div>
        {apiError && <span>Api Error</span>}
      </div>
    </nav>
  );
};

export default Header;
