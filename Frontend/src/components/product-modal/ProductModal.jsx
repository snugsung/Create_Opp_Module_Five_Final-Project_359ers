import { useEffect } from "react";import * as Constants from "../../utils/constants";
import styles from "./ProductModal.module.css";


/**
 * ProductModal Component
 *
 * @description
 * Displays a modal containing full product details.
 * Modal closes when:
 *   - User clicks the close (X) button
 *   - User clicks outside the modal window
 *
 * @param {Object} product - The selected product to display
 * @param {Function} onClose - Function that closes the modal
 *
 * @returns JSX modal component
 */

const ProductModal = ({ product, onClose }) => {
  const imageSrc = product?.image || Constants.PLACEHOLDER_IMAGE;
  /**
   * Locks page scroll while the modal is open.
   *
   * When the component mounts, scrolling on the main page is disabled.
   * When the component unmounts (modal closes), scrolling is restored.
   */
  useEffect(() => {
    // Disable main page scroll when modal opens
    document.body.style.overflow = "hidden";

    return () => {
      // Re-enable scroll when modal closes
      document.body.style.overflow = "auto";
    };
  }, []);

  // Prefer the backend hex codes, fall back to any name fields if present
  const primaryColorValue =
    product?.primaryColorCode ?? product?.primaryColor ?? "";
  const secondaryColorValue =
    product?.secondaryColorCode ?? product?.secondaryColor ?? "";

  const normalizeColor = (raw) => raw?.toString().trim().toLowerCase() || "";

  /**
   * Maps a raw color to a CSS class for the swatch.
   */
  const getColorClass = (rawColor) => {
    const value = normalizeColor(rawColor);

    if (!value) return styles.swatch;

    // Map known hex codes from the backend to CSS classes
    switch (value) {
      case "#000000":
        return `${styles.swatch} ${styles.black}`;
      case "#ffffff":
        return `${styles.swatch} ${styles.white}`;
      case "#39add1":
      case "#3079ab":
        return `${styles.swatch} ${styles.blue}`;
      case "#c25975":
      case "#838cc7":
      case "#7d669e":
      case "#f092b0":
        return `${styles.swatch} ${styles.purple}`;
      case "#e15258":
        return `${styles.swatch} ${styles.red}`;
      case "#f9845b":
        return `${styles.swatch} ${styles.orange}`;
      case "#53bbb4":
      case "#51b46d":
        return `${styles.swatch} ${styles.green}`;
      case "#e0ab18":
        return `${styles.swatch} ${styles.yellow}`;
      case "#637a91":
      case "#b7c0c7":
        return `${styles.swatch} ${styles.gray}`;
      default:
        break;
    }

    // Fallback for named colors
    if (value.includes("red")) return `${styles.swatch} ${styles.red}`;
    if (value.includes("blue")) return `${styles.swatch} ${styles.blue}`;
    if (value.includes("green")) return `${styles.swatch} ${styles.green}`;
    if (value.includes("black")) return `${styles.swatch} ${styles.black}`;
    if (value.includes("white")) return `${styles.swatch} ${styles.white}`;
    if (value.includes("grey") || value.includes("gray"))
      return `${styles.swatch} ${styles.gray}`;
    if (value.includes("yellow")) return `${styles.swatch} ${styles.yellow}`;
    if (value.includes("orange")) return `${styles.swatch} ${styles.orange}`;
    if (value.includes("purple")) return `${styles.swatch} ${styles.purple}`;
    if (value.includes("pink")) return `${styles.swatch} ${styles.pink}`;
    if (value.includes("brown")) return `${styles.swatch} ${styles.brown}`;
    if (value.includes("navy")) return `${styles.swatch} ${styles.navy}`;
    if (value.includes("teal")) return `${styles.swatch} ${styles.teal}`;
    if (value.includes("maroon")) return `${styles.swatch} ${styles.maroon}`;

    return styles.swatch;
  };

  /**
   * Maps a raw color to a user-friendly label string
   */
  const getColorLabel = (rawColor) => {
    const value = normalizeColor(rawColor);

    if (!value) return "N/A";

    // Hex codes first
    switch (value) {
      case "#000000":
        return "Black";
      case "#ffffff":
        return "White";
      case "#39add1":
      case "#3079ab":
        return "Blue";
      case "#c25975":
      case "#838cc7":
      case "#7d669e":
      case "#f092b0":
        return "Purple";
      case "#e15258":
        return "Red";
      case "#f9845b":
        return "Orange";
      case "#53bbb4":
      case "#51b46d":
        return "Green";
      case "#e0ab18":
        return "Yellow";
      case "#637a91":
      case "#b7c0c7":
        return "Gray";
      default:
        break;
    }

    // Fallback for named colors
    if (value.includes("red")) return "Red";
    if (value.includes("blue")) return "Blue";
    if (value.includes("green")) return "Green";
    if (value.includes("black")) return "Black";
    if (value.includes("white")) return "White";
    if (value.includes("grey") || value.includes("gray")) return "Gray";
    if (value.includes("yellow")) return "Yellow";
    if (value.includes("orange")) return "Orange";
    if (value.includes("purple")) return "Purple";
    if (value.includes("pink")) return "Pink";
    if (value.includes("brown")) return "Brown";
    if (value.includes("navy")) return "Navy";
    if (value.includes("teal")) return "Teal";
    if (value.includes("maroon")) return "Maroon";

    // If not recognized, show the raw value
    return rawColor;
  };

  return (
    // Overlay background + close on outside click
    <div className={styles.overlay} onClick={onClose}>
      {/* Modal content - stops click from closing modal */}
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Modal header with close button */}
        <div className={styles.header}>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        {/* Modal body */}
        <div className={styles.body}>
          {/* Department (Demographic) */}
          <p>
            <strong>Department:</strong> {product?.demographic}
          </p>

          {/* Product name */}
          <h2>{product?.name}</h2>

          {/* Product image */}
          <img src={imageSrc} alt={product?.name} className={styles.image} />

          {/* Description */}
          <p>
            <strong>Description:</strong> {product?.description}
          </p>

          {/* Category & Type together */}
          <p>
            <strong>Category:</strong> {product?.category} — {product?.type}
          </p>

          {/* Primary Color */}
          <p>
            <strong>Primary Color:</strong>
            <span className={getColorClass(primaryColorValue)} />
            <span className={styles.colorName}>
              {getColorLabel(primaryColorValue)}
            </span>
          </p>

          {/* Secondary Color */}
          <p>
            <strong>Secondary Color:</strong>
            <span className={getColorClass(secondaryColorValue)} />
            <span className={styles.colorName}>
              {getColorLabel(secondaryColorValue)}
            </span>
          </p>

          {/* Price */}
          <p>
            <strong>Price:</strong> ${product?.price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
