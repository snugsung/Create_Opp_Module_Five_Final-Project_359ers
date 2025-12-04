import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { DEPARTMENTS } from "../../utils/constants";
import SearchIcon from "./SearchIcon";
import WishlistIcon from "./WishlistIcon";
import CartIcon from "./CartIcon";
import LoginIcon from "./LoginIcon";
import LoginModal from '../login-modal/LoginModal';
import LoginLink from './LoginLink';
import { getSessionTokenContent, clearSessionToken } from '../../utils/sessionStorageManager';

/**
 * @name Header
 * @description Displays the navigation header
 * @return component
 */
const Header = () => {
  const [apiError] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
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
      } catch (error) {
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
    }
  };

  const handleLogout = () => {
    clearSessionToken();
    setIsLoggedIn(false);
    setUserEmail(null);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary" >
        <div className="container-fluid">
          <a className="navbar-brand p-1 fs-2" href="/"><img src="/359sports_logo.svg" width="72" height="72" className="p-1"></img>359sports</a>
          <ul className="navbar-nav position-absolute start-50 translate-middle-x mb-2
  mb-lg-0" >
            {DEPARTMENTS.map((department, key) =>
              <li key={key} className="nav-item"><NavLink className="nav-link fs-3" to={`/departments/${department}`}>{department}</NavLink></li>)}
          </ul>
          <LoginLink
            isLoggedIn={isLoggedIn}
            userEmail={userEmail}
            onLoginClick={() => setShowLoginModal(true)}
            onLogoutClick={handleLogout}
          />
          {apiError && <span>Api Error</span>}
        </div>
      </nav>
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default Header;
