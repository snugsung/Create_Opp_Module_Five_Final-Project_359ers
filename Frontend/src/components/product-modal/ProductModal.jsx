import { useEffect } from "react";
import * as Constants from "../../utils/constants";
import styles from "./ProductModal.module.css";

/**
 * ProductModal Component
 *
 * Displays product details in a modal window.
 * Closes on X button or clicking outside the modal.
 *
 * @param {Object} product - product data
 * @param {Function} onClose - closes the modal
 */
const ProductModal = ({ product, onClose }) => {
  const imageSrc = product?.image || Constants.PLACEHOLDER_IMAGE;

  // disable body scroll while modal open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const normalizeColor = (raw) => raw?.toString().trim().toLowerCase() || "";

  const getColorClass = (rawColor) => {
    const value = normalizeColor(rawColor);

    switch (value) {
      case "#000000":
        return `${styles.colorRect} ${styles.black}`;
      case "#ffffff":
        return `${styles.colorRect} ${styles.white}`;
      case "#39add1":
      case "#3079ab":
        return `${styles.colorRect} ${styles.blue}`;
      case "#c25975":
      case "#838cc7":
      case "#7d669e":
      case "#f092b0":
        return `${styles.colorRect} ${styles.purple}`;
      case "#e15258":
        return `${styles.colorRect} ${styles.red}`;
      case "#f9845b":
        return `${styles.colorRect} ${styles.orange}`;
      case "#53bbb4":
      case "#51b46d":
        return `${styles.colorRect} ${styles.green}`;
      case "#e0ab18":
        return `${styles.colorRect} ${styles.yellow}`;
      case "#637a91":
      case "#b7c0c7":
        return `${styles.colorRect} ${styles.gray}`;
      default:
        return styles.colorRect;
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Top gradient bar with close button */}
        <div className={styles.header}>
          <button className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
        </div>

        <div className={styles.body}>
          {/* Name */}
          <h2 className={styles.name}>{product?.name}</h2>

          {/* Department */}
          <p className={styles.line}>{product?.demographic}</p>

          {/* Image */}
          <img src={imageSrc} alt={product?.name} className={styles.image} />

          {/* Category + Type */}
          <p className={styles.line}>
            {product?.category} — {product?.type}
          </p>

          {/* Color swatches */}
          <div className={styles.colorRow}>
            <div
              className={getColorClass(
                product?.primaryColorCode || product?.primaryColor
              )}
            />
            <div
              className={getColorClass(
                product?.secondaryColorCode || product?.secondaryColor
              )}
            />
          </div>

          {/* Price */}
          <p className={styles.price}>${product?.price}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
