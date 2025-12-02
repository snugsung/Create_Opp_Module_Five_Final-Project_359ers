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
import SearchResultsPage from "../search/SearchResultsPage";

function App() {
  return (
    <BrowserRouter>
      <div className={styles.App}>
        <CartProvider>
          <Header />
          <main>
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

              {/* Checkout & confirmation */}
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/confirmation" element={<ConfirmationPage />} />

              {/* Search results page */}
              <Route path="/search" element={<SearchResultsPage />} />

              {/* Department product pages */}
              {DEPARTMENTS.map((department) => (
                <Route
                  key={department}
                  path={`/departments/${department}`}
                  element={<ProductPage />}
                />
              ))}
            </Routes>
          </main>
          <Footer />
        </CartProvider>
      </div>
    </BrowserRouter>
  );
}

export default App;
