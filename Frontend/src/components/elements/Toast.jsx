import { useEffect } from "react";
import styles from "./Toast.module.css";

const Toast = ({ show, message, onClose, variant = "default" }) => {
  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(() => onClose(), 2000);
    return () => clearTimeout(timer);
  }, [show]);

  if (!show) return null;

  const variantClass = styles[variant] || "";

  return (
    <div className={`${styles.toast} ${variantClass}`}>
      {message}
    </div>
  );
};

export default Toast;
