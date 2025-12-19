import styles from "./WishlistIcon.module.css";

/**
 * @name WishlistIcon
 * @description Wishlist icon button with label
 * @return component
 */
const WishlistIcon = ({ onClick }) => {
  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className={`btn btn-link p-0 ${styles.wishlistIcon}`}
        aria-label="Wishlist"
        onClick={onClick}
      >
        <i className="bi bi-heart"></i>
      </button>
      <span className="headerIconLabel">Wishlist</span>
    </div>
  );
};

export default WishlistIcon;
