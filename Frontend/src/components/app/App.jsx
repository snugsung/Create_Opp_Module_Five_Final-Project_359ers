import styles from "./App.module.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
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
import GiftGuideBanner from "../gift-guide/GiftGuideBanner";
import GiftGuideQuizPage from "../gift-guide/GiftGuideQuizPage";
import ErrorBoundary from "../error/ErrorBoundary";

function App() {
  return (
    <LoginModalProvider>
      <ErrorBoundary>
        <CartProvider>
          <BrowserRouter>
            <div className={styles.appRoot}>
              <WishlistProvider>
                <Header />
                <main className={styles.mainContent}>
                  <Routes>
                    {/* Home page – slideshow + featured product sections */}
                    <Route
                      path="/"
                      element={
                        <>
                          <Slideshow />
                          <GiftGuideBanner />
                          <NewProducts />
                          <PopularProducts />
                        </>
                      }
                    />
                    <Route
                      exact
                      path="/gift-guide-quiz"
                      element={<GiftGuideQuizPage />}
                    />
                    <Route
                      exact
                      path="/product/:id"
                      element={<ProductLandingPage />}
                    />
                    <Route exact path="/cart" element={<ViewShoppingCart />} />
                    <Route exact path="/wishlist" element={<Wishlist />} />
                    <Route exact path="/checkout" element={<CheckoutPage />} />
                    <Route
                      exact
                      path="/confirmation"
                      element={<ConfirmationPage />}
                    />

                    {/* Search results page */}
                    <Route path="/search" element={<SearchResultsPage />} />

                    {/* Department product pages */}
                    <Route
                      path="/departments/:demographic"
                      element={<ProductPage />}
                    />
                  </Routes>
                </main>
                <Footer />
              </WishlistProvider>
            </div>
          </BrowserRouter>
        </CartProvider>
      </ErrorBoundary>
    </LoginModalProvider>
  );
}

export default App;
