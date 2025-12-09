import { useNavigate } from "react-router-dom";
import { useWishlist } from "../wishlist/WishlistContext";
import styles from "./WishlistICon.module.css";

/**
 * @name WishlistIcon
 * @description Wishlist icon button with label
 * @return component
 */
const WishlistIcon = () => {
  const navigate = useNavigate();
  const { wishlist } = useWishlist();
  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className={`btn btn-link p-0 ${styles.wishlistIcon}`}
        aria-label="Wishlist"
        onClick={() => navigate("/wishlist")}
      >
        <i className="bi bi-heart"></i>
        {wishlist.items.length > 0 && (
          <span className={styles.wishlistBadge}>{wishlist.items.length}</span>
        )}
      </button>
      <span className="headerIconLabel">Wishlist</span>
    </div>
  );
};

export default WishlistIcon;
