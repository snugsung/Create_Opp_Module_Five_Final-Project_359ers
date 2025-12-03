import { useState, useEffect, useRef } from "react";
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
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  // Ref for the search icon + dropdown container
  const searchContainerRef = useRef(null);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed.length < MIN_SEARCH_LENGTH) {
      return;
    }

    // Navigate to the Search Results page with the term as a query parameter
    navigate(`/search?term=${encodeURIComponent(trimmed)}`);

    // Close the search panel after navigating
    setIsSearchOpen(false);
  };

  const trimmedSearch = searchTerm.trim();
  const isSearchEnabled = trimmedSearch.length >= MIN_SEARCH_LENGTH;

  const toggleSearchOpen = () => {
    setIsSearchOpen((prev) => !prev);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  // Close the search dropdown when clicking outside of it
  useEffect(() => {
    if (!isSearchOpen) return;

    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSearchOpen]);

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
            {/* Search icon + label + dropdown that opens/closes */}
            <div
              className="d-flex flex-column align-items-center headerIconWrapper"
              ref={searchContainerRef}
            >
              <button
                type="button"
                className="btn btn-link p-0 headerIconButton"
                aria-label="Open search"
                onClick={toggleSearchOpen}
              >
                <i className="bi bi-search"></i>
              </button>
              <span className="headerIconLabel">Search</span>

              {/* Search box */}
              {isSearchOpen && (
                <div className="headerSearchOverlayRight">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="d-flex align-items-center"
                    role="search"
                  >
                    <input
                      type="search"
                      placeholder="Search products"
                      aria-label="Search products"
                      className="form-control headerSearchInput"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <button
                      type="submit"
                      className="btn btn-outline-secondary ms-2 d-flex align-items-center justify-content-center searchButton"
                      aria-label="Search"
                      disabled={!isSearchEnabled}
                    >
                      <i className="bi bi-search"></i>
                    </button>

                    <button
                      type="button"
                      className="btn btn-link ms-2 headerIconButton"
                      onClick={closeSearch}
                      aria-label="Close search"
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </form>

                  {trimmedSearch.length > 0 && !isSearchEnabled && (
                    <span className="text-muted small mt-1">
                      Enter at least 3 letters to search.
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist icon + label */}
            <div className="d-flex flex-column align-items-center headerIconWrapper">
              <button
                type="button"
                className="btn btn-link p-0 headerIconButton"
                aria-label="Wishlist"
              >
                <i className="bi bi-heart"></i>
              </button>
              <span className="headerIconLabel">Wishlist</span>
            </div>

            {/* Cart icon + label */}
            <div className="d-flex flex-column align-items-center headerIconWrapper">
              <button
                type="button"
                className="btn btn-link p-0 headerIconButton"
                aria-label="Shopping Cart"
              >
                <i className="bi bi-cart3"></i>
              </button>
              <span className="headerIconLabel">Cart</span>
            </div>

            {/* Login icon + label */}
            <div className="d-flex flex-column align-items-center headerIconWrapper">
              <button
                type="button"
                className="btn btn-link p-0 headerIconButton"
                aria-label="Login"
              >
                <i className="bi bi-person"></i>
              </button>
              <span className="headerIconLabel">Login</span>
            </div>
          </div>

        </div>

        {apiError && <span>Api Error</span>}
      </div>
    </nav>
  );
};

export default Header;
