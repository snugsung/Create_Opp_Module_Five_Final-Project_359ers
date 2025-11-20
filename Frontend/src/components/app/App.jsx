// App.jsx
import './App.module.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductPage from '../product-page/ProductPage';
import CheckoutPage from '../checkout-page/CheckoutPage';
import ConfirmationPage from '../confirmation-page/ConfirmationPage';
import Header from '../header/Header';
import { CartProvider } from '../checkout-page/CartContext';
import PopularProducts from '../PopularProducts/PopularProducts';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <CartProvider>
        <Routes>
          <Route exact path="/" element={
            <div>
              {/* Popular Products Section at the top */}
              <PopularProducts />
              {/* Existing Product Page below */}
              <ProductPage />
            </div>
          } />
          <Route exact path="/checkout" element={<CheckoutPage />} />
          <Route exact path="/confirmation" element={<ConfirmationPage />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;