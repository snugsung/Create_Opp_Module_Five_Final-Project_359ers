import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { DEPARTMENTS } from "../../utils/constants";
import UserEmail from "./UserEmail";
import SearchIcon from "./SearchIcon";
import WishlistIcon from "./WishlistIcon";
import CartIcon from "./CartIcon";
import LoginIcon from "./LoginIcon";
import LoginModal from "../login-modal/LoginModal";
import {
  getSessionTokenContent,
  clearSessionToken,
} from "../../utils/sessionStorageManager";
import { useCart } from "../../context/CartContext";
import { useLoginModal } from "../login-modal/LoginModalContext";

/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const navigate = useNavigate();
  const { showLoginModal, showLogin, hideLogin, loginModalMsg } =
    useLoginModal();
  const { cartCount } = useCart();
  const [apiError] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState(null);

  // Check for existing token on component mount
  useEffect(() => {
    const tokenContent = getSessionTokenContent();
    if (tokenContent) {
      try {
        const decoded = JSON.parse(tokenContent);
        if (decoded.sub) {
          setIsLoggedIn(true);
          setUserEmail(decoded.sub);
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
      navigate("/");
    }
  };

  const handleLogout = () => {
    clearSessionToken();
    setIsLoggedIn(false);
    setUserEmail(null);
  };

  const handleCartClick = () => {
    const tokenContent = getSessionTokenContent();
    const currentPath = window.location.pathname;

    if (!tokenContent) {
      if (currentPath.startsWith("/cart")) {
        setTimeout(() => navigate("/cart"), 0);
        return;
      }
    }
    navigate("/cart");
  };

  const handleWishlistClick = () => {
    const tokenContent = getSessionTokenContent();
    const currentPath = window.location.pathname;

    if (!tokenContent) {
      if (currentPath.startsWith("/wishlist")) {
        navigate("/");
        setTimeout(() => navigate("/wishlist"), 0);
        return;
      }
    }
    navigate("/wishlist");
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
            359sports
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
              <UserEmail
                className="p-1"
                isLoggedIn={isLoggedIn}
                userEmail={userEmail}
              />
              <SearchIcon />
              <WishlistIcon onClick={handleWishlistClick} />
              <CartIcon cartCount={cartCount} onClick={handleCartClick} />
              <LoginIcon
                isLoggedIn={isLoggedIn}
                userEmail={userEmail}
                onLoginClick={() => showLogin("Please log in.")}
                onLogoutClick={handleLogout}
              />
            </div>
          </div>

          {apiError && <span>Api Error</span>}
        </div>
      </nav>
      {showLoginModal && (
        <LoginModal
          onClose={hideLogin}
          onLoginSuccess={handleLoginSuccess}
          message={loginModalMsg}
        />
      )}
    </>
  );
};

export default Header;
