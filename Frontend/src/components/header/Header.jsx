import { useState } from "react";
import { NavLink } from "react-router-dom";
import { DEPARTMENTS } from "../../utils/constants";
import SearchIcon from "./SearchIcon";
import WishlistIcon from "./WishlistIcon";
import CartIcon from "./CartIcon";
import LoginIcon from "./LoginIcon";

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
        {/* Logo + brand */}
        <a className="navbar-brand p-1 fs-2" href="/">
          <img
            src="/359sports_logo.svg"
            width="72"
            height="72"
            className="p-1"
            alt="359sports logo"
          />
          359sports
        </a>

        {/* Centered departments */}
        <ul className="navbar-nav position-absolute start-50 translate-middle-x mb-2 mb-lg-0">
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

        {/* Icons + search bar grouped together */}
        <div className="d-flex align-items-center ms-auto me-3 headerRight">
          <div className="d-flex align-items-center gap-3 headerIconGroup">
            <SearchIcon />
            <WishlistIcon />
            <CartIcon />
            <LoginIcon />
          </div>
        </div>

        {apiError && <span>Api Error</span>}
      </div>
    </nav>
  );
};

export default Header;
