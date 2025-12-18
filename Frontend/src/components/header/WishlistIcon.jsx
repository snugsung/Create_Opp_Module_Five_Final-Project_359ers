import { useNavigate } from "react-router-dom";
import styles from "./WishlistIcon.module.css";

/**
 * @name WishlistIcon
 * @description Wishlist icon button with label
 * @return component
 */
const WishlistIcon = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className={`btn btn-link p-0 ${styles.wishlistIcon}`}
        aria-label="Wishlist"
        onClick={() => navigate("/wishlist")}
      >
        <i className="bi bi-heart"></i>
      </button>
      <span className="headerIconLabel">Wishlist</span>
    </div>
  );
};

export default WishlistIcon;
