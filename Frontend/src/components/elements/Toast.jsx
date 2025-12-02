import { useEffect } from "react";
import styles from "./Toast.module.css";

/**
 * Simple Toast component.
 * Shows a small popup message appears near the element.
 *
 * @param {boolean} show - controls visibility
 * @param {string} message - text inside toast
 * @param {function} onClose - function to hide toast (auto or manual)
 */
const Toast = ({ show, message, onClose }) => {
  // Auto-hide after 2 sec
  useEffect(() => {
  if (!show) return; // если не показываем — ничего не делаем

  const timer = setTimeout(() => {
    onClose(); // скрываем
  }, 2000);

  return () => clearTimeout(timer);
}, [show]);

  if (!show) return null;

  return (
    <div className={styles.toast}>
      {message}
    </div>
  );
};

export default Toast;
