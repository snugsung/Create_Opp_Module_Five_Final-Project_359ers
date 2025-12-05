import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const MIN_SEARCH_LENGTH = 3;

/**
 * @name SearchIcon
 * @description Search icon with dropdown search form
 * @return component
 */
const SearchIcon = () => {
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
  );
};

export default SearchIcon;
