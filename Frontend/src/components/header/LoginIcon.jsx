import { useNavigate } from 'react-router-dom';

/**
 * @name LoginIcon
 * @description Login icon button with label or displays user info with logout
 * @param {boolean} isLoggedIn - Whether user is authenticated
 * @param {string} userEmail - The logged-in user's email address
 * @param {Function} onLoginClick - Callback function when login button is clicked
 * @param {Function} onLogoutClick - Callback function when logout link is clicked
 * @return component
 */
const LoginIcon = ({ isLoggedIn, userEmail, onLoginClick, onLogoutClick }) => {
  const navigate = useNavigate();
  if (isLoggedIn) {
    // Logged in state: show email + logout
    return (
      <div className="d-flex flex-column align-items-center headerIconWrapper">
        <button
          type="button"
          className="btn btn-link p-0 headerIconButton"
          aria-label="Logout"
          onClick={(e) => {
            e.preventDefault();
            onLogoutClick();
            navigate('/');
          }}
        >
          <i className="bi bi-person"></i>
        </button>
        <span className="headerIconLabel">Logout</span>
      </div>
    );
  }

  // Not logged in: show icon button
  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className="btn btn-link p-0 headerIconButton"
        aria-label="Login"
        onClick={onLoginClick}
      >
        <i className="bi bi-person"></i>
      </button>
      <span className="headerIconLabel">Login</span>
    </div>
  );
};

export default LoginIcon;
