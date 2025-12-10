import styles from "./App.module.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../protected-routes/ProtectedRoute";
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

function App() {
  return (
    <LoginModalProvider>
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
                        <NewProducts />
                        <PopularProducts />
                      </>
                    }
                  />
                  <Route
                    exact
                    path="/product/:id"
                    element={<ProductLandingPage />}
                  />
                  <Route
                    exact
                    path="/cart"
                    element={
                      <ProtectedRoute message="Please log in to add items to your cart.">
                        <ViewShoppingCart />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    exact
                    path="/wishlist"
                    element={
                      <ProtectedRoute message="Please log in to view your wishlist.">
                        <Wishlist />
                      </ProtectedRoute>
                    }
                  />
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
    </LoginModalProvider>
  );
}

export default App;
