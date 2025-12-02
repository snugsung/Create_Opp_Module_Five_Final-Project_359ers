import { useState } from "react";
import styles from "./ViewShoppingCart.module.css";

const ViewShoppingCart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Lightweight Shoe",
      category: "Running",
      department: "Men",
      price: 49.99,
      quantity: 2,
      image: "/images/running2.webp",
    },
    {
      id: 2,
      name: "Shock Absorbing Glove",
      category: "Boxing",
      department: "Women",
      price: 19.99,
      quantity: 1,
      image: "/images/boxing-mens2.webp",
    },
  ]);

  const getItemTotal = (item) => item.price * item.quantity;
  const getCartTotal = () =>
    cartItems.reduce((sum, item) => sum + getItemTotal(item), 0);
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const updateCartQty = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  return (
    <div className="container">
      <h2 className={styles.CartHeader}>My Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className={styles.EmptyMessage}>
          Nothing to see here. Add products to your cart to get started!
        </p>
      ) : (
        <table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Product</th>
              <th>Image</th>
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
                  <img src={item.image} alt={item.name} rounded />
                </td>
                <td>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) =>
                      updateCartQty(item.id, parseInt(e.target.value))
                    }
                  />
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td>${getItemTotal(item).toFixed(2)}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => removeItem(item.id)}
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
