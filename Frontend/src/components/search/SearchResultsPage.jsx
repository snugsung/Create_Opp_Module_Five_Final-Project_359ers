import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import * as Constants from "../../utils/constants";
import HttpHelper from "../../utils/HttpHelper";
import { redirectToError } from "../../utils/errorRedirect";
import styles from "../product-page/ProductPage.module.css";
import FiltersSidebar from "../filters/FiltersSidebar";

const PRODUCTS_PER_PAGE = 20;
const PAGE_WINDOW_SIZE = 5;
const MIN_SEARCH_LENGTH = 3;

/**
 * @name SearchResultsPage
 * @description Fetches all products, filters by search term,
 *              and displays matching products with pagination.
 * @return JSX component
 */
const SearchResultsPage = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const rawTerm = params.get("term") || "";
  const searchTerm = rawTerm.trim();

  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Categories selected in the sidebar (sports + pets)
  const [selectedCategories, setSelectedCategories] = useState([]);

  const tooShortTerm =
    searchTerm.length > 0 && searchTerm.length < MIN_SEARCH_LENGTH;

  // Reset page and filters when the search term changes
  useEffect(() => {
    setCurrentPage(1);
    setSelectedCategories([]);
  }, [searchTerm]);

  // Fetch products only when searchTerm is valid (>= 3 letters)
  useEffect(() => {
    if (!searchTerm || tooShortTerm) {
      setProducts([]);
      return;
    }

    HttpHelper(Constants.PRODUCTS_ENDPOINT, "GET")
      .then((response) => {
        if (response.ok) return response.json();

        // Non-OK HTTP response -> redirect to /error/:code
        redirectToError(navigate, response);
        return null;
      })
      .then((data) => {
        // If we redirected, data will be null
        if (data) setProducts(data);
      })
      .catch((err) => {
        // Network failure / fetch rejection -> redirect to /error/503
        redirectToError(navigate, err);
      });
  }, [searchTerm, tooShortTerm, navigate]);

  const normalizedTerm = searchTerm.toLowerCase();

  // Filter by name, description, category, type
  const filteredByTerm = useMemo(() => {
    if (!normalizedTerm || tooShortTerm) return [];

    return products.filter((product) => {
      const fields = [
        product.name,
        product.description,
        product.category,
        product.type,
      ];

      return fields.some(
        (val) =>
          typeof val === "string" && val.toLowerCase().includes(normalizedTerm)
      );
    });
  }, [products, normalizedTerm, tooShortTerm]);

  // Apply sports/pets category filters from the sidebar
  const filteredSearchResults = useMemo(() => {
    if (selectedCategories.length === 0) {
      return filteredByTerm;
    }
    return filteredByTerm.filter((product) =>
      selectedCategories.includes(product.category)
    );
  }, [filteredByTerm, selectedCategories]);

  const totalElements = filteredSearchResults.length;
  const totalPages =
    totalElements === 0 ? 1 : Math.ceil(totalElements / PRODUCTS_PER_PAGE);

  // Zero-based indices for the current page
  const startIndexZeroBased = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndexZeroBased = startIndexZeroBased + PRODUCTS_PER_PAGE;

  // 1-based indices for the summary line
  const displayStartIndex =
    totalElements === 0 ? 0 : startIndexZeroBased + 1;
  const displayEndIndex =
    totalElements === 0
      ? 0
      : Math.min(endIndexZeroBased, totalElements);

  const pagedProducts =
    totalElements === 0
      ? []
      : filteredSearchResults.slice(startIndexZeroBased, endIndexZeroBased);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Calculate page window (1–5, 6–10, etc.)
  const windowIndex = Math.floor((currentPage - 1) / PAGE_WINDOW_SIZE);
  let startPage = windowIndex * PAGE_WINDOW_SIZE + 1;
  let endPage = Math.min(startPage + PAGE_WINDOW_SIZE - 1, totalPages);

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const handleWindowJump = (dir) => {
    if (dir === "back") {
      const newPage = Math.max(1, startPage - 1);
      handlePageChange(newPage);
    } else {
      const newPage = Math.min(totalPages, endPage + 1);
      handlePageChange(newPage);
    }
  };

  const noMatches = !tooShortTerm && searchTerm && totalElements === 0;

  const handleFilters = (categories) => {
    setSelectedCategories(categories);
    setCurrentPage(1);
  };

  return (
    <div className={styles.page}>
      <FiltersSidebar
        mode="search" // show both Sports and Pets filter sections
        selectedCategories={selectedCategories}
        onFilterChange={handleFilters}
      />

      <div className={styles.content}>
        {/* Minimum character requirement message for manual URL navigation  */}
        {tooShortTerm && (
          <p className="ms-5 mt-3 text-muted">
            Please enter at least 3 letters to search. We’ll help you find the
            right gear.
          </p>
        )}

        {/* Results summary */}
        {!tooShortTerm && totalElements > 0 && (
          <p className={`${styles.summary} ms-5`}>
            Showing {displayStartIndex}-{displayEndIndex} of {totalElements}{" "}
            products
          </p>
        )}

        {/* No matches message */}
        {noMatches && (
          <div className="container">
            <h2 className={styles.CartHeader}> Search Results</h2>
            <br />
            <div className={styles.EmptyMessage}>
              <img
                src="/images/searchicon-3.svg"
                alt="No results"
                className={styles.NoResultsImg}
              />
              <strong>Nothing found for &quot;{searchTerm}&quot;.</strong>
              <strong className={styles.AccentColor}>Give it another shot!</strong>
            </div>
          </div>
        )}

        {/* Product grid */}
        <div className={styles.app}>
          {pagedProducts.map((prod) => (
            <div key={prod.id} className={styles.cardWrapper}>
              <ProductCard product={prod} showPrice={true} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        {!tooShortTerm && totalElements > PRODUCTS_PER_PAGE && (
          <nav className={styles.pagination}>
            <button
              className={styles.pageButton}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {startPage > 1 && (
              <button
                className={styles.pageNumberButton}
                onClick={() => handleWindowJump("back")}
              >
                &laquo;
              </button>
            )}

            <ul className={styles.pageNumberList}>
              {pageNumbers.map((page) => (
                <li key={page}>
                  <button
                    className={`${styles.pageNumberButton} ${
                      page === currentPage ? styles.activePage : ""
                    }`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>

            {endPage < totalPages && (
              <button
                className={styles.pageNumberButton}
                onClick={() => handleWindowJump("forward")}
              >
                &raquo;
              </button>
            )}

            <button
              className={styles.pageButton}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>

            <span className={styles.pageInfo}>
              Page {currentPage} of {totalPages}
            </span>
          </nav>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;
