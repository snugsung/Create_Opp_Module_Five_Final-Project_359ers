import { useWishlist } from "./WishlistContext";
import styles from "./Wishlist.module.css";
import { useCart } from "../../context/CartContext";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  // Fallback price OLY for display
  const getSafePrice = (item) => item.price ?? 79.99;

  return (
    <div className="container">
      <h2 className={styles.CartHeader}>My Wishlist</h2>
      <br />
      {wishlist.items.length === 0 ? (
        <div className={styles.EmptyList}>
          <img
            src="/images/wishlist-svgrepo-com (1).svg"
            alt="Empty Wishlist"
            className={styles.EmptyImage}
          />
          <strong className={styles.EmptyMessage}>
            Add products to your Wishlist to get started!
          </strong>
        </div>
      ) : (
        <table className="table table-striped table-bordered table-hover">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {wishlist.items.map((item) => {
              const price = getSafePrice(item);
              return (
                <tr key={item.id}>
                  <td>
                    <div className={styles.ProductColumn}>
                      <div>{item.title}</div>
                      <img
                        src={item.image}
                        alt={item.title}
                        className={styles.CartImage}
                      />
                    </div>
                  </td>
                  <td>${price.toFixed(2)}</td>
                  <td>
                    <button
                      className={styles.AddButton}
                      onClick={() => {
                        const productId = item.productId ?? item.id;
                        console.log("Adding to cart:", productId, item.title);

                        if (!productId) {
                          console.error("No productId found for item:", item);
                          return;
                        }

                        addToCart(productId, 1);
                        removeFromWishlist(item.id);
                      }}
                    >
                      Add to Cart
                    </button>
                    <button
                      className={styles.RemoveButton}
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Wishlist;
