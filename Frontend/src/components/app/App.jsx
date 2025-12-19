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
import GiftGuideBanner from "../gift-guide/GiftGuideBanner";
import GiftGuideQuizPage from "../gift-guide/GiftGuideQuizPage";
import ErrorBoundary from "../error/ErrorBoundary";
import CollectionPage from "../collection-page/Collectionpage";
import CollectionBanner from "../banner/Banner";
import ScrollToTopButton from "../scrollToTopButton/ScrollToTopButton";
import HolidayDecoration from "../holidayDecoration/HolidayDecoration";
import ProtectedRoute from "../protected-routes/ProtectedRoute";
import ErrorPage from "../error/ErrorPage";
import PurchaseHistory from "../purchase-history/PurchaseHistory"; 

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
                        <GiftGuideBanner />
                        <NewProducts />
                          <CollectionBanner />
                        <PopularProducts />
                      </>
                    }
                  />

                  <Route path="/gift-guide-quiz" element={<GiftGuideQuizPage />} />
                  <Route path="/product/:id" element={<ProductLandingPage />} />
                  <Route path="/cart" element={<ProtectedRoute message="Please log in to view your cart."><ViewShoppingCart /></ProtectedRoute>} />
                  <Route path="/wishlist" element={<ProtectedRoute message="Please log in to view your cart."><Wishlist /></ProtectedRoute>} />
                    <Route path="/collection/:side" element={<CollectionPage />} />
                  <Route path="/checkout" element={<ProtectedRoute suppressModal={true}><CheckoutPage /></ProtectedRoute>} />
                  <Route path="/purchase-history" element={<ProtectedRoute message="Please log in to view your purchase history."><PurchaseHistory /></ProtectedRoute>} />
                  <Route path="/confirmation" element={<ConfirmationPage />} />
                  <Route path="/search" element={<SearchResultsPage />} />
                  <Route
                    path="/departments/:demographic"
                    element={<ProductPage />}
                  />
                  <Route path="/error/:code" element={<ErrorPage />} />
                  <Route path="*" element={<ErrorPage code={404} />} />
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
