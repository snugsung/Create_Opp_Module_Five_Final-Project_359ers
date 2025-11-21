import "./App.module.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductPage from "../product-page/ProductPage";
import CheckoutPage from "../checkout-page/CheckoutPage";
import ConfirmationPage from "../confirmation-page/ConfirmationPage";
import Header from "../header/Header";
import { CartProvider } from "../checkout-page/CartContext";
import { DEPARTMENTS } from "../../utils/constants";
import Footer from "../footer/Footer";
import PopularProducts from "../PopularProducts/PopularProducts";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <CartProvider>
        <Routes>
          <Route
            exact
            path="/"
            element={
              <>
                <PopularProducts />
                <ProductPage />
              </>
            }
          />

          <Route exact path="/checkout" element={<CheckoutPage />} />
          <Route exact path="/confirmation" element={<ConfirmationPage />} />

          {DEPARTMENTS.map((department, key) => (
            <Route
              key={key}
              exact
              path="/departments/:demographic"
              element={<ProductPage />}
            />
          ))}
        </Routes>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
