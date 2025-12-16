import styles from "./App.module.css";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import ProductPage from "../product-page/ProductPage";
import CheckoutPage from "../checkout-page/CheckoutPage";
import ConfirmationPage from "../confirmation-page/ConfirmationPage";
import Header from "../header/Header";
import { CartProvider } from "../../context/CartContext";
import Footer from "../footer/Footer";
import NewProducts from "../new-products/NewProducts";
import PopularProducts from "../popular-products/PopularProducts";
import Slideshow from "../slideshow/Slideshow";
import ProductLandingPage from "../ProductLandingPage/ProductLandingPage";
import SearchResultsPage from "../search/SearchResultsPage";
import ViewShoppingCart from "../cart/ViewShoppingCart";
import { WishlistProvider } from "../wishlist/WishlistContext";
import Wishlist from "../wishlist/Wishlist";
import { LoginModalProvider } from "../login-modal/LoginModalContext";
import ErrorBoundary from "../error/ErrorBoundary";
import ScrollToTopButton from "../scrollToTopButton/ScrollToTopButton";
import HolidayDecoration from "../holidayDecoration/HolidayDecoration";

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <LoginModalProvider>
      <ErrorBoundary>
        <CartProvider>
          <div className={styles.appRoot}>
            <WishlistProvider>
              <Header />

              <main className={styles.mainContent}>
                <Routes>
                  <Route
                    path="/"
                    element={
                      <>
                        <Slideshow />
                        <NewProducts />
                        <PopularProducts />
                      </>
                    }
                  />

                  <Route path="/product/:id" element={<ProductLandingPage />} />
                  <Route path="/cart" element={<ViewShoppingCart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/confirmation" element={<ConfirmationPage />} />
                  <Route path="/search" element={<SearchResultsPage />} />
                  <Route
                    path="/departments/:demographic"
                    element={<ProductPage />}
                  />
                </Routes>

                <ScrollToTopButton />

                {!isHomePage && <HolidayDecoration />}
              </main>

              <Footer />
            </WishlistProvider>
          </div>
        </CartProvider>
      </ErrorBoundary>
    </LoginModalProvider>
  );
}

export default App;
