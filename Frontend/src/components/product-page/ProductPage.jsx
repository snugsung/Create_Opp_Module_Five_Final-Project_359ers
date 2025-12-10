import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import styles from "./ProductPage.module.css";
import * as Constants from "../../utils/constants";
import fetchProducts from "./ProductPageService";
import FiltersSidebar from "../filters/FiltersSidebar";

const PRODUCTS_PER_PAGE = 20;
const PAGE_WINDOW_SIZE = 5;

/**
 * @name ProductPage
 * @description fetches products from API and displays products as product cards
 * @return component
 */
const ProductPage = () => {
  const { demographic } = useParams();

  const [products, setProducts] = useState([]);
  const [apiError, setApiError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageMetadata, setPageMetadata] = useState({
    totalPages: 1,
    totalElements: 0,
    pageSize: PRODUCTS_PER_PAGE,
    pageNumber: 0
  });

  const isSearchPage = !demographic;  
const isPetsPage = demographic === "pets";

  const [selectedCategories, setSelectedCategories] = useState([]);

  // Reset to first page whenever the demographic filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [demographic]);

  // Fetch one page of products from the backend
  useEffect(() => {
    fetchProducts(
      currentPage - 1, // backend is zero-based
      PRODUCTS_PER_PAGE,
      demographic,
      setProducts,
      setApiError,
      setPageMetadata
    );
  }, [currentPage, demographic]);

  const totalPages = pageMetadata.totalPages || 1;
  const totalElements = pageMetadata.totalElements || 0;

  // 1-based index of first/last product in the current page within the current result set
  const startIndex =
    totalElements === 0 ? 0 : (currentPage - 1) * PRODUCTS_PER_PAGE + 1;
  const endIndex =
    totalElements === 0
      ? 0
      : Math.min(currentPage * PRODUCTS_PER_PAGE, totalElements);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
     window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
  };

  // Fixed-size windows of pages:
  // pages 1–5, 6–10, 11–15, etc.
  const windowIndex = Math.floor((currentPage - 1) / PAGE_WINDOW_SIZE);
  let startPage = windowIndex * PAGE_WINDOW_SIZE + 1;
  let endPage = startPage + PAGE_WINDOW_SIZE - 1;

  if (endPage > totalPages) {
    endPage = totalPages;
  }

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i += 1) {
    pageNumbers.push(i);
  }

  // Jump back/forward by one window of pages (5 at a time),
  // and set the current page to the first page of that window.
  const handleWindowJump = (direction) => {
    if (direction === "back") {
      // previous block: go to the page right before the current window
      const newCurrent = Math.max(1, startPage - 1);
      handlePageChange(newCurrent);
    } else if (direction === "forward") {
      // next block: go to the page right after the current window
      const newCurrent = Math.min(totalPages, endPage + 1);
      handlePageChange(newCurrent);
    }
  };
  const handleFilters = (categories) => {
  setSelectedCategories(categories);
};
const filteredProducts =selectedCategories.length ===0? products: products.filter(
  (product)=>selectedCategories.includes(product.category)
);

let sidebarMode;

if (isSearchPage) {
  sidebarMode = "search";
} else if (isPetsPage) {
  sidebarMode = "pets";
} else {
  sidebarMode = "sports";
}

  return (
    <div className={styles.page}>
<FiltersSidebar
mode={sidebarMode}
      selectedCategories={selectedCategories}
      onFilterChange={handleFilters}
    />


      <div className={styles.content}>
        {apiError && (
          <p className={styles.errMsg} data-testid="errMsg">
            {Constants.API_ERROR}
          </p>
        )}

        {demographic && <h1 className="ms-5 mt-2 fs-4">Search results</h1>}

        {totalElements > 0 && (
          <p className={`${styles.summary} ms-5`}>
            Showing {startIndex}-{endIndex} of {totalElements} products
          </p>
        )}

        <div className={styles.app}>
          {filteredProducts.map((product) => (
            <div key={product.id} className={styles.cardWrapper}>
              <ProductCard product={product} showPrice={true} />
            </div>
          ))}
        </div>
      

      {totalElements > PRODUCTS_PER_PAGE && (
        <nav className={styles.pagination} aria-label="Product pagination">
          <button
            type="button"
            className={styles.pageButton}
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {/* Jump back a window of pages */}
          {startPage > 1 && (
            <button
              type="button"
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
                  type="button"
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

          {/* Jump forward a window of pages */}
          {endPage < totalPages && (
            <button
              type="button"
              className={styles.pageNumberButton}
              onClick={() => handleWindowJump("forward")}
            >
              &raquo;
            </button>
          )}

          <button
            type="button"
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

export default ProductPage;
