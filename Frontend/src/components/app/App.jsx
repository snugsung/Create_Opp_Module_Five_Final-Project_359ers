<<<<<<< HEAD
// App.jsx
=======
>>>>>>> 4f55132c424b8624d1b025b9140ef8b005a080b8
import './App.module.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductPage from '../product-page/ProductPage';
import CheckoutPage from '../checkout-page/CheckoutPage';
import ConfirmationPage from '../confirmation-page/ConfirmationPage';
import Header from '../header/Header';
import { CartProvider } from '../checkout-page/CartContext';
<<<<<<< HEAD
import PopularProducts from '../PopularProducts/PopularProducts';
=======

import { DEPARTMENTS } from '../../utils/constants';
>>>>>>> 4f55132c424b8624d1b025b9140ef8b005a080b8

function App() {
  return (
    <BrowserRouter>
<<<<<<< HEAD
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
=======
    <Header />
    <CartProvider>
    <Routes>
      <Route exact path="/" element={<ProductPage />} />
      <Route exact path="/checkout" element={<CheckoutPage />} />
      <Route exact path="/confirmation" element={<ConfirmationPage />} />
      {DEPARTMENTS.map((department, key) => <Route key={key} exact path="/departments/:demographic" element={<ProductPage />} />
)}
    </Routes>
    </CartProvider>
  </BrowserRouter>
  )
>>>>>>> 4f55132c424b8624d1b025b9140ef8b005a080b8
}

export default App;