import './App.module.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductPage from '../product-page/ProductPage';
import CheckoutPage from '../checkout-page/CheckoutPage';
import ConfirmationPage from '../confirmation-page/ConfirmationPage';
import Header from '../header/Header';
import { CartProvider } from '../checkout-page/CartContext';
import Slideshow from '../slideshow/Slideshow';
function App() {

  return (
    <>
    
    <BrowserRouter>
    <Header />
    <Slideshow/>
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
}

export default App
