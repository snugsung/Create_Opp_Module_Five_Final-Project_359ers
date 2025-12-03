import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { DEPARTMENTS } from "../../utils/constants";

const MIN_SEARCH_LENGTH = 3;

/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const [apiError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed.length < MIN_SEARCH_LENGTH) {
      return;
    }

    // Navigate to the Search Results page with the term as a query parameter
    navigate(`/search?term=${encodeURIComponent(trimmed)}`);
  };

  const trimmedSearch = searchTerm.trim();
  const isSearchEnabled = trimmedSearch.length >= MIN_SEARCH_LENGTH;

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
        <div className="d-flex align-items-center ms-auto gap-3">
          {/* Placeholder container for login / cart / wishlist icons. */}
          <div className="d-flex align-items-center gap-2">
            {/* TODO: add Login icon */}
            {/* TODO: add Add to Cart icon */}
            {/* TODO: add Wishlist icon */}
          </div>

          {/* Search box */}
          <form
            onSubmit={handleSearchSubmit}
            className="d-flex flex-column"
            role="search"
          >
            <div className="d-flex align-items-center">
              <input
                type="search"
                placeholder="Search products"
                aria-label="Search products"
                className="form-control"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-outline-secondary ms-2 d-flex align-items-center justify-content-center"
                aria-label="Search"
                disabled={!isSearchEnabled}
              >
                <img
                  src="/icons/magnifying-glass.svg"
                  alt="Search"
                  width="20"
                  height="20"
                />
              </button>
            </div>

            {trimmedSearch.length > 0 && !isSearchEnabled && (
              <span className="text-muted small ms-1 mt-1">
                Enter at least 3 letters to search.
              </span>
            )}
          </form>
        </div>

        {apiError && <span>Api Error</span>}
      </div>
    </nav>
  );
};

export default Header;
