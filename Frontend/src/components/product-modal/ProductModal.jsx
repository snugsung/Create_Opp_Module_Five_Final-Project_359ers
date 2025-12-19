import { useEffect, useState } from "react";
import Toast from "../elements/Toast";
import * as Constants from "../../utils/constants";
import styles from "./ProductModal.module.css";
import AddToCartButton from "../add-to-cart/AddToCartButton";
import { useCart } from "../../context/CartContext";
import LoginModal from "../login-modal/LoginModal";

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

  const { addToCart } = useCart();

  /**
   * Adds selected product to the user's shopping cart.
   * Calls backend API to store the item, then shows confirmation toast.
   *
   * @param {number|string} id - Product ID to add to cart
   */

  const isLoggedIn = !!sessionStorage.getItem("token");
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleAdd = (product) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    addToCart(product.id, 1);
    setShowToast(true);
  };

  // Disable body scroll while the modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // Color values from the backend (prefer hex codes, fall back to names)
  const primaryColorValue =
    product?.primaryColorCode ?? product?.primaryColor ?? "";
  const secondaryColorValue =
    product?.secondaryColorCode ?? product?.secondaryColor ?? "";

  // Normalizes color value to a lowercase string for comparison
  const normalizeColor = (raw) => raw?.toString().trim().toLowerCase() || "";

  // Returns the CSS class for a color swatch rectangle
  const getColorClass = (rawColor) => {
    const value = normalizeColor(rawColor);

    if (!value) return styles.colorRect;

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
        break;
    }

    if (value.includes("red")) return `${styles.colorRect} ${styles.red}`;
    if (value.includes("blue")) return `${styles.colorRect} ${styles.blue}`;
    if (value.includes("green")) return `${styles.colorRect} ${styles.green}`;
    if (value.includes("black")) return `${styles.colorRect} ${styles.black}`;
    if (value.includes("white")) return `${styles.colorRect} ${styles.white}`;
    if (value.includes("grey") || value.includes("gray"))
      return `${styles.colorRect} ${styles.gray}`;
    if (value.includes("yellow")) return `${styles.colorRect} ${styles.yellow}`;
    if (value.includes("orange")) return `${styles.colorRect} ${styles.orange}`;
    if (value.includes("purple")) return `${styles.colorRect} ${styles.purple}`;
    if (value.includes("pink")) return `${styles.colorRect} ${styles.pink}`;
    if (value.includes("brown")) return `${styles.colorRect} ${styles.brown}`;
    if (value.includes("navy")) return `${styles.colorRect} ${styles.navy}`;
    if (value.includes("teal")) return `${styles.colorRect} ${styles.teal}`;
    if (value.includes("maroon")) return `${styles.colorRect} ${styles.maroon}`;

    return styles.colorRect;
  };

  // Returns the display name for a color (from hex or raw string)
  const getColorLabel = (rawColor) => {
    const value = normalizeColor(rawColor);

    if (!value) return "N/A";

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

    return rawColor;
  };
  const [showToast, setShowToast] = useState(false);

  return (
    <>
      {/* Full-screen overlay that darkens the background and closes on click */}
      <div className={styles.overlay} onClick={onClose}>
        {/* Modal content; click inside should not close the modal */}
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          {/* Gradient header bar with close button */}
          <div className={styles.header}>
            <button
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          {/* Main modal body with product details */}
          <div className={styles.body}>
            {/* Department (Men / Women / Kids) */}
            <p className={styles.department}>{product?.department}</p>

            {/* Product name */}
            <h2 className={styles.name}>{product?.name}</h2>

            {/* Category and type on a single line */}
            <p className={styles.categoryType}>
              {product?.category} · {product?.type}
            </p>

            {/* Product image */}
            <img src={imageSrc} alt={product?.name} className={styles.image} />

            {/* Product description */}
            <p className={styles.description}>{product?.description}</p>

            {/* Color swatches section */}
            <div className={styles.colorsSection}>
              <p className={styles.colorsLabel}>Available in</p>
              <div className={styles.colorRow}>
                <div className={styles.colorItem}>
                  <span className={getColorClass(primaryColorValue)} 
                  style={{ backgroundColor: primaryColorValue }}/>
                  <span className={styles.colorName}>
                    {getColorLabel(primaryColorValue)}
                  </span>
                </div>
                <div className={styles.colorItem}>
                  <span className={getColorClass(secondaryColorValue)} 
                  style={{ backgroundColor: secondaryColorValue }}/>
                  <span className={styles.colorName}>
                    {getColorLabel(secondaryColorValue)}
                  </span>
                </div>
              </div>
            </div>

            {/* Product price */}
            <p className={styles.price}>
              {product?.price ? `$${product.price}` : "$79.99"}
            </p>

            <div className={styles.addButtonWrapper}>
              <AddToCartButton onClick={() => handleAdd(product)} />
              {/* Toast notification */}
              <Toast
                show={showToast}
                message="Added to cart!"
                onClose={() => setShowToast(false)}
                 variant="modal-inline"
              />
            </div>
          </div>
        </div>
      </div>
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </>
  );
};

export default ProductModal;
