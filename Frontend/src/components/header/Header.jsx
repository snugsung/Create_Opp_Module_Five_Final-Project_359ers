// src/components/header/Header.jsx
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { DEPARTMENTS } from "../../utils/constants";
import UserEmail from "./UserEmail";
import SearchIcon from "./SearchIcon";
import WishlistIcon from "./WishlistIcon";
import CartIcon from "./CartIcon";
import LoginIcon from "./LoginIcon";
import LoginModal from "../login-modal/LoginModal";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import {
  getSessionTokenContent,
  clearSessionToken
} from "../../utils/sessionStorageManager";
import { useCart } from "../../context/CartContext";
import { useLoginModal } from "../login-modal/LoginModalContext";
import { useWishlist } from "../wishlist/WishlistContext";
import "./Header.css";
import Lottie from "lottie-react";
import santaHatAnimation from "../../assets/lottie/christmas-hat.json";


/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const navigate = useNavigate();
  const {
    showLoginModal,
    showLogin,
    hideLogin,
    loginModalMsg,
    runPostLoginAction
  } = useLoginModal();
  const { cartCount, clearCart } = useCart();
  const { clearWishlist, loadWishlistForUser } = useWishlist();
  const [apiError] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState(null);
  const [userFirstName, setUserFirstName] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false); // ADD THIS STATE

  // Check for existing token on component mount
  useEffect(() => {
    const tokenContent = getSessionTokenContent();
    if (tokenContent) {
      try {
        const decoded = JSON.parse(tokenContent);
        if (decoded.sub) {
          setIsLoggedIn(true);
          setUserEmail(decoded.sub);
          setUserFirstName(decoded.firstName || null);
        }
      } catch {
        // Invalid token, clear it
        clearSessionToken();
      }
    }
  }, []);

  const handleLoginSuccess = () => {
    const tokenContent = getSessionTokenContent();
    if (tokenContent) {
      const decoded = JSON.parse(tokenContent);
      setIsLoggedIn(true);
      setUserEmail(decoded.sub);
      setUserFirstName(decoded.firstName || null);
      loadWishlistForUser(decoded.sub);
    }
    runPostLoginAction();
  };

  const redirectIfOnProtectedPage = () => {
    const path = window.location.pathname;
    if (path === "/cart" || path === "/wishlist" || path === "/checkout") {
      navigate("/", { replace: true });
    }
  };

  const handleLogout = () => {
    clearSessionToken();
    clearCart();
    clearWishlist();
    setIsLoggedIn(false);
    setUserEmail(null);
    setUserFirstName(null);
    setShowProfileMenu(false); // Close profile menu on logout

    // If user logs out while on a protected page, kick them back home immediately
    redirectIfOnProtectedPage();
  };

  const handleCartClick = () => {
    const tokenContent = getSessionTokenContent();

    if (!tokenContent) {
      showLogin("Please log in to view your cart.", () => navigate("/cart"));
      return;
    }

    navigate("/cart");
  };

  const handleWishlistClick = () => {
    const tokenContent = getSessionTokenContent();

    if (!tokenContent) {
      showLogin("Please log in to view your wishlist.", () =>
        navigate("/wishlist")
      );
      return;
    }

    navigate("/wishlist");
  };

  const handleCloseLoginModal = () => {
    const tokenContent = getSessionTokenContent();

    hideLogin();

    // Only redirect to home when user closes/clicks off without logging in
    if (!tokenContent) {
      navigate("/", { replace: true });
    }
  };

  const handleProfileClick = () => {
    setShowProfileMenu(true);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          {/* Logo + brand */}
          <a className="navbar-brand p-1 fs-2" href="/">
  <img
    src="/359sports_logo.svg"
    width="72"
    height="72"
    className="p-1"
    alt="359sports logo"
  />

  <span className="logo-text">
    359sport
    <span className="logo-s-wrapper">
  <span className="logo-s-letter">s</span>
  <span className="santa-hat">
    <Lottie animationData={santaHatAnimation} loop />
  </span>
</span>

  </span>
</a>


          {/* Centered departments */}
          <ul className="navbar-nav position-absolute start-50 translate-middle-x mb-2 mb-lg-0">
            {DEPARTMENTS.map((department, key) => (
              <li key={key} className="nav-item">
                <NavLink
                  className="nav-link fs-3"
                  to={`/departments/${department}`}
                >
                  {department}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Icons + search bar grouped together */}
          <div className="d-flex align-items-center ms-auto me-3 headerRight">
            <div className="d-flex align-items-center gap-3 headerIconGroup">
              {/* Update UserEmail to include click handler */}
              <div onClick={handleProfileClick} style={{ cursor: 'pointer' }}>
                <UserEmail
                  className="p-1"
                  isLoggedIn={isLoggedIn}
                  userEmail={userFirstName || userEmail}
                  onProfileClick={handleProfileClick}
                />
              </div>
              <SearchIcon />
              <WishlistIcon onClick={handleWishlistClick} />
              <CartIcon cartCount={cartCount} onClick={handleCartClick} />
              <LoginIcon
                isLoggedIn={isLoggedIn}
                userEmail={userFirstName || userEmail}
                onLoginClick={() => showLogin()}
                onLogoutClick={handleLogout}
              />
            </div>
          </div>

          {apiError && <span>Api Error</span>}
        </div>
      </nav>

      {showLoginModal && (
        <LoginModal
          onClose={handleCloseLoginModal}
          onLoginSuccess={handleLoginSuccess}
          message={loginModalMsg}
        />
      )}

      {/* ADD ProfileMenu component */}
      {showProfileMenu && (
        <ProfileMenu
          userEmail={userFirstName || userEmail}
          onClose={() => setShowProfileMenu(false)}
          onLogout={handleLogout}
          navigate={navigate}
        />
      )}
    </>
  );
};

export default Header;