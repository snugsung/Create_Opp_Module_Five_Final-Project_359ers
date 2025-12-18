import { useState } from "react";
import { useWishlist } from "./WishlistContext";
import styles from "./Wishlist.module.css";
import { useCart } from "../../context/CartContext";
import { useLoginModal } from "../login-modal/LoginModalContext";
import Toast from "../elements/Toast";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showLogin } = useLoginModal();
  const isLoggedIn = !!sessionStorage.getItem("token");

  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const triggerToast = (message) => {
    setToastMsg(message);
    setShowToast(true);
  };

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
          <p>Add products to your wishlist to get started!</p>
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
                        if (!productId) return;

                        const doAddToCart = () => {
                          addToCart(productId, 1);
                          removeFromWishlist(item.id);
                          triggerToast("Added to cart!");
                        };

                        if (!isLoggedIn) {
                          showLogin("Please log in to continue.", doAddToCart);
                          return;
                        }

                        doAddToCart();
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

      <Toast
        show={showToast}
        message={toastMsg}
        onClose={() => setShowToast(false)}
        variant="page-fixed"
      />
    </div>
  );
};

export default Wishlist;
