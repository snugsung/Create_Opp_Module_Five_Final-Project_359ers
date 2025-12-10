import styles from "./ViewShoppingCart.module.css";
import { useCart } from "../../context/CartContext";
const ViewShoppingCart = () => {
  const { cartItems, removeFromCart, updateCartItemQuantity, setCartItems } =
    useCart();

  const getSafePrice = (item) => item.price ?? 79.99;
  const getItemTotal = (item) => getSafePrice(item) * item.quantity;
  const getCartTotal = () =>
    cartItems.reduce((sum, item) => sum + getItemTotal(item), 0);
  const removeItem = (item) => {
    removeFromCart(item.id, item.productId);
  };

  const handleQtyChange = (item) => (e) => {
    let newQty = Number(e.target.value);
    if (isNaN(newQty)) return;
    if (newQty < 0) newQty = 0;
    setCartItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, quantity: newQty } : i))
    );

    updateCartItemQuantity(item.id, newQty);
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
            {cartItems.map((item) => {
              const price = getSafePrice(item);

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
                      className="form-control quantity-input"
                      value={item.quantity}
                      min="0"
                      onChange={handleQtyChange(item)}
                    />
                  </td>
                  <td>${price.toFixed(2)}</td>
                  <td>${(price * item.quantity).toFixed(2)}</td>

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
