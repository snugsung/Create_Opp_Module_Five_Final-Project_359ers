import styles from "./ViewShoppingCart.module.css";
import { useCart } from "../../context/CartContext";
import { useNavigate } from 'react-router-dom';

const ViewShoppingCart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateCartItemQuantity } = useCart();

  const getSafePrice = (item) => item.price ?? 79.99;
  const getItemTotal = (item) => getSafePrice(item) * item.quantity;
  const getCartTotal = () =>
    cartItems.reduce((sum, item) => sum + getItemTotal(item), 0);
  const removeItem = (item) => {
    removeFromCart(item.id, item.productId);
  };

  const updateCartQty = (item, newQty) => {
    if (newQty < 1) return;
    updateCartItemQuantity(item.id, item.productId, newQty);
  };
  console.log("Cart items:", cartItems);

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
                      value={item.quantity}
                      min="1"
                      onChange={(e) => {
                        const qty = parseInt(e.target.value, 10);
                        if (!isNaN(qty)) updateCartQty(item, qty);
                      }}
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
            <tr>
              <td colSpan="5" className="text-center">
                <button
                  className={styles.CheckoutButton}
                  onClick={() => navigate('/checkout')}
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
