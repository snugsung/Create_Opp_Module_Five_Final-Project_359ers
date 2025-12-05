import styles from "./ViewShoppingCart.module.css";
import { useCartDispatch, useCart } from "../checkout-page/CartContext";

const ViewShoppingCart = () => {
  const { products: cartItems } = useCart();
  const dispatch = useCartDispatch();

  const getItemTotal = (item) => item.price * item.quantity;
  const getCartTotal = () =>
    cartItems.reduce((sum, item) => sum + getItemTotal(item), 0);
  const removeItem = (item) => {
    dispatch({ type: "delete", product: item });
  };

  const updateCartQty = (title, newQty) => {
    if (newQty < 1) return;
    dispatch({ type: "updateQty", product: title, quantity: newQty });
  };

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
          <strong>Add products to your cart to get started!</strong>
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
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <div>
                    <div>{item.title}</div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className={styles.CartImage}
                    />
                  </div>
                </td>
                <td>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) => {
                      const qty = parseInt(e.target.value, 10);
                      if (!isNaN(qty)) updateCartQty(item.title, qty);
                    }}
                  />
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td>${getItemTotal(item).toFixed(2)}</td>
                <td>
                  <button
                    className={styles.RemoveButton}
                    onClick={() => removeItem(item)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan="4" className="text-end">
                <strong>Cart Total</strong>
              </td>
              <td colSpan="2">
                <strong>${getCartTotal().toFixed(2)}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewShoppingCart;
