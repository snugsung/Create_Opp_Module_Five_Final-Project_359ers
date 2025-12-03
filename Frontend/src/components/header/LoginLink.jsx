/**
 * @name LoginLink
 * @description Navigation link that triggers the login modal or displays user info with logout
 * @param {boolean} isLoggedIn - Whether user is authenticated
 * @param {string} userEmail - The logged-in user's email address
 * @param {Function} onLoginClick - Callback function when login link is clicked
 * @param {Function} onLogoutClick - Callback function when logout link is clicked
 * @return component
 */
const LoginLink = ({ isLoggedIn, userEmail, onLoginClick, onLogoutClick }) => {
  if (isLoggedIn) {
    // Logged in state: show email + logout
    return (
      <ul className="navbar-nav ms-auto align-items-center">
        <li className="nav-item">
          <span className="navbar-text fs-6 me-2">{userEmail}</span>
        </li>
        <li className="nav-item">
          <a
            className="nav-link fs-5"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onLogoutClick();
            }}
            style={{ cursor: 'pointer' }}
          >
            Logout
          </a>
        </li>
      </ul>
    );
  }

  // Not logged in: show login link
  return (
    <ul className="navbar-nav ms-auto">
      <li className="nav-item">
        <a
          className="nav-link fs-5"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onLoginClick();
          }}
          style={{ cursor: 'pointer' }}
        >
          Login
        </a>
      </li>
    </ul>
  );
};

export default LoginLink;
