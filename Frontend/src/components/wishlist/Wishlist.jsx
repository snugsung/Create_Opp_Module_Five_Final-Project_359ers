import { useWishlist } from "./WishlistContext";
import styles from "./Wishlist.module.css";
import { useCart } from "../../context/CartContext";
import { useLoginModal } from "../login-modal/LoginModalContext";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showLogin } = useLoginModal();
  const isLoggedIn = !!sessionStorage.getItem("token");

  const getSafePrice = (item) => item.price ?? 79.99;

  return (
    <div className="container">
      <h2 className={styles.CartHeader}>My Wishlist</h2>
      <br />
      {wishlist.items.length === 0 ? (
        <div className={styles.EmptyList}>
          <img
            src="/images/heart-svgrepo-com (1).svg"
            alt="Empty Wishlist"
            className={styles.EmptyImage}
          />
          {isLoggedIn ? (
            <p>Add products to your cart to get started!</p>
          ) : (
            <p>
              Oh no! Your wishlist is empty. Log in to add to your wishlist.
            </p>
          )}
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
                        if (!productId) {
                          return;
                        }

                        if (!isLoggedIn) {
                          showLogin("Please log in to continue.", () => {
                            addToCart(productId, 1);
                            removeFromWishlist(item.id);
                          });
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
