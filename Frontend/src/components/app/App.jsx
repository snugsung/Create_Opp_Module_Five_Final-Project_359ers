import styles from "./App.module.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductPage from "../product-page/ProductPage";
import CheckoutPage from "../checkout-page/CheckoutPage";
import ConfirmationPage from "../confirmation-page/ConfirmationPage";
import Header from "../header/Header";
import { CartProvider } from "../checkout-page/CartContext";
import { DEPARTMENTS } from "../../utils/constants";
import Footer from "../footer/Footer";
import NewProducts from "../new-products/NewProducts";
import PopularProducts from "../popular-products/PopularProducts";
import Slideshow from "../slideshow/Slideshow";
import ViewShoppingCart from "../cart/ViewShoppingCart";
import { WishlistProvider } from "../wishlist/WishlistContext";
import Wishlist from "../wishlist/Wishlist";

function App() {
  return (
    <BrowserRouter>
      <div className={styles.appRoot}>
        <WishlistProvider>
          <CartProvider>
            <Header />
            <main className={styles.mainContent}>
              <Routes>
                <Route
                  exact
                  path="/"
                  element={
                    <>
                      <Slideshow />
                      <NewProducts />
                      <PopularProducts />
                    </>
                  }
                />
                <Route exact path="/cart" element={<ViewShoppingCart />} />
                <Route exact path="/checkout" element={<CheckoutPage />} />
                <Route exact path="/wishlist" element={<Wishlist />} />
                <Route
                  exact
                  path="/confirmation"
                  element={<ConfirmationPage />}
                />

                {DEPARTMENTS.map((department, key) => (
                  <Route
                    key={key}
                    exact
                    path="/departments/:demographic"
                    element={<ProductPage />}
                  />
                ))}
              </Routes>
            </main>
            <Footer />
          </CartProvider>
        </WishlistProvider>
      </div>
    </BrowserRouter>
  );
}

export default App;
