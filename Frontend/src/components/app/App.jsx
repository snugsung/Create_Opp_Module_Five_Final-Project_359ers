<<<<<<< HEAD
import "./App.module.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductPage from "../product-page/ProductPage";
import CheckoutPage from "../checkout-page/CheckoutPage";
import ConfirmationPage from "../confirmation-page/ConfirmationPage";
import Header from "../header/Header";
import { CartProvider } from "../checkout-page/CartContext";
import Footer from "../footer/Footer";
=======
import './App.module.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductPage from '../product-page/ProductPage';
import CheckoutPage from '../checkout-page/CheckoutPage';
import ConfirmationPage from '../confirmation-page/ConfirmationPage';
import Header from '../header/Header';
import { CartProvider } from '../checkout-page/CartContext';
import Slideshow from '../slideshow/Slideshow';
>>>>>>> 01f27b16317d64c32c01d561e5bdc0e23b60d600
function App() {
  return (
    <>
    <Slideshow/>
    <BrowserRouter>
<<<<<<< HEAD
      <Header />
      <CartProvider>
        <Routes>
          <Route exact path="/" element={<ProductPage />} />
          <Route exact path="/checkout" element={<CheckoutPage />} />
          <Route exact path="/confirmation" element={<ConfirmationPage />} />
        </Routes>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
=======
    
    
    <CartProvider>
    <Routes>
      <Route exact path="/" element={<ProductPage />} />
      <Route exact path="/checkout" element={<CheckoutPage />} />
      <Route exact path="/confirmation" element={<ConfirmationPage />} />
    </Routes>
    </CartProvider>
  </BrowserRouter>
  </>
  )
>>>>>>> 01f27b16317d64c32c01d561e5bdc0e23b60d600
}

export default App;
