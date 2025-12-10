import { useState, useEffect } from "react";
import HttpHelper from "../../utils/HttpHelper";
import { setSessionToken } from "../../utils/sessionStorageManager";
import styles from "./LoginModal.module.css";

/**
 * @name LoginModal
 * @description Modal component for user login
 * @param {Function} onClose - Callback function to close the modal
 * @param {Function} onLoginSuccess - Callback function called after successful login
 * @return component
 */
const LoginModal = ({ onClose, onLoginSuccess, message }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Disable body scroll while the modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await HttpHelper("/login", "POST", {
        email,
        password,
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(
          errorData.message || "Login failed. Please check your credentials."
        );
        setIsLoading(false);
        return;
      }

      const data = await response.json();

      if (data.token) {
        setSessionToken(data.token);
        setIsLoading(false);
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        onClose();
      } else {
        setError("Login failed. No token received.");
        setIsLoading(false);
      }
    } catch {
      setError("An error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h5 className={styles.title}>Login</h5>
          <button
            className={styles.closeButton}
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        {message && <div className={styles.infoMessage}>{message}</div>}
        <div className={styles.body}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                className={styles.input}
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="email"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                type="password"
                className={styles.input}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="current-password"
              />
            </div>
            {error && (
              <div className={styles.error} role="alert">
                {error}
              </div>
            )}
            <button
              type="submit"
              className={styles.button}
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
