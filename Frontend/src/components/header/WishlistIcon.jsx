/**
 * @name WishlistIcon
 * @description Wishlist icon button with label
 * @return component
 */
const WishlistIcon = () => {
  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className="btn btn-link p-0 headerIconButton"
        aria-label="Wishlist"
      >
        <i className="bi bi-heart"></i>
      </button>
      <span className="headerIconLabel">Wishlist</span>
    </div>
  );
};

export default WishlistIcon;
