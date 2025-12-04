/**
 * @name LoginIcon
 * @description Login icon button with label
 * @return component
 */
const LoginIcon = () => {
  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className="btn btn-link p-0 headerIconButton"
        aria-label="Login"
      >
        <i className="bi bi-person"></i>
      </button>
      <span className="headerIconLabel">Login</span>
    </div>
  );
};

export default LoginIcon;
