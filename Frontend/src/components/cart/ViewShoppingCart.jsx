import styles from "./ViewShoppingCart.module.css";
import { useCart } from "../../context/CartContext";
import { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";

const ViewShoppingCart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    updateCartItemQuantity,
    setCartItemQuantityLocal,
  } = useCart();
  const isLoggedIn = !!sessionStorage.getItem("token");

  const [localQuantities, setLocalQuantities] = useState({});

  // Stores per-item debounce timers so we don't spam PATCH on every keystroke
  const saveTimersRef = useRef({});

  // Tracks the latest local quantity values so we can flush saves on unmount/navigation
  const latestQuantitiesRef = useRef({});

  useEffect(() => {
    latestQuantitiesRef.current = localQuantities;
  }, [localQuantities]);

  // Keeps the input field values consistent if cartItems updates from server/context changes
  useEffect(() => {
    setLocalQuantities((prev) => {
      const next = { ...prev };

      cartItems.forEach((item) => {
        if (next[item.id] === undefined) next[item.id] = item.quantity;
      });

      Object.keys(next).forEach((id) => {
        if (!cartItems.some((ci) => String(ci.id) === String(id))) delete next[id];
      });

      return next;
    });
  }, [cartItems]);

  // Clears any pending timers on unmount so we don't call updates after navigation
  // IMPORTANT: We flush pending saves first so quantity persists if user navigates away quickly
  useEffect(() => {
    return () => {
      const timers = saveTimersRef.current;

      Object.keys(timers).forEach((itemId) => {
        clearTimeout(timers[itemId]);

        const raw = latestQuantitiesRef.current[itemId];
        const qty = Number(raw);

        if (Number.isFinite(qty) && qty > 0) {
          // Flush the last intended quantity to the server
          updateCartItemQuantity(itemId, qty);
        }
      });

      saveTimersRef.current = {};
    };
  }, [updateCartItemQuantity]);

  const getSafePrice = (item) => item.price ?? 79.99;

  const removeItem = (item) => {
    removeFromCart(item.id);
    setLocalQuantities((prev) => {
      const copy = { ...prev };
      delete copy[item.id];
      return copy;
    });
  };

  // Schedules a server save for this item after a short delay
  const scheduleServerSave = (itemId, qty) => {
    if (saveTimersRef.current[itemId]) {
      clearTimeout(saveTimersRef.current[itemId]);
    }

    saveTimersRef.current[itemId] = setTimeout(() => {
      updateCartItemQuantity(itemId, qty);
      delete saveTimersRef.current[itemId];
    }, 400);
  };

  const handleQtyChange = (item, value) => {
    if (value === "") {
      setLocalQuantities((prev) => ({ ...prev, [item.id]: "" }));
      return;
    }

    const qty = Number(value);
    if (isNaN(qty)) return;

    if (qty <= 0) {
      removeItem(item);
      return;
    }

    setLocalQuantities((prev) => ({ ...prev, [item.id]: qty }));

    // Update context immediately so cart badge/count updates right away
    setCartItemQuantityLocal(item.id, qty);

    // Persist shortly after user stops typing
    scheduleServerSave(item.id, qty);
  };

  const handleQtyBlur = (item) => {
    const raw = localQuantities[item.id];
    const qty = Number(raw);

    if (raw === "" || isNaN(qty)) {
      setLocalQuantities((prev) => ({ ...prev, [item.id]: item.quantity }));
      return;
    }

    if (qty <= 0) {
      removeItem(item);
      return;
    }

    if (saveTimersRef.current[item.id]) {
      clearTimeout(saveTimersRef.current[item.id]);
      delete saveTimersRef.current[item.id];
    }

    updateCartItemQuantity(item.id, qty);
  };

  // Cart total that matches what the user is currently seeing/typing
  const cartTotalDisplay = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const qty = Number(localQuantities[item.id] ?? item.quantity) || 0;
      const price = Number(getSafePrice(item));
      return sum + price * qty;
    }, 0);
  }, [cartItems, localQuantities]);

  return (
    <div className="container">
      <h2 className={styles.CartHeader}>Shopping Cart</h2>
      <br></br>
      {cartItems.length === 0 ? (
        <div className={styles.EmptyMessage}>
          <img
            src="/images/empty-cart-img-removebg-preview.png"
            alt="Empty Cart"
            className={styles.EmptyCartImg}
          />
          {isLoggedIn ? (
            <p>Add products to your cart to get started!</p>
          ) : (
            <p>Oh no! Your cart is empty. Log in to start adding products.</p>
          )}
        </div>
      ) : (
        <table
          className={`table table-striped table-bordered table-hover ${styles.CartTable}`}
        >
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => {
              const price = getSafePrice(item);
              const displayQty = localQuantities[item.id] ?? item.quantity;

              return (
                <tr key={item.id}>
                  <td>
                    <div>
                      <div>
                        {item.title || item.name || `Product ${item.productId}`}
                      </div>
                      <img
                        src={item.image || "/images/default-product.png"}
                        alt={item.title || "Product"}
                        className={styles.CartImage}
                      />
                    </div>
                  </td>
                  <td>
                    <input
                      type="number"
                      value={displayQty}
                      min="0"
                      step="1"
                      onChange={(e) => handleQtyChange(item, e.target.value)}
                      onBlur={() => handleQtyBlur(item)}
                    />
                  </td>
                  <td>${Number(price).toFixed(2)}</td>
                  <td>${(Number(price) * (Number(displayQty) || 0)).toFixed(2)}</td>

                  <td>
                    <button
                      className={styles.RemoveButton}
                      onClick={() => removeItem(item)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}

            {/* Cart Total row aligned under the Total column for symmetry */}
            <tr className={styles.CartTotalRow}>
              <td />
              <td />
              <td />
              <td className={styles.CartTotalCell}>
                <strong>Cart Total</strong>
              </td>
              <td className={styles.CartTotalCell}>
                <strong>${cartTotalDisplay.toFixed(2)}</strong>
              </td>
            </tr>

            <tr>
              <td colSpan="5" className="text-center">
                <button
                  className={styles.CheckoutButton}
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewShoppingCart;
