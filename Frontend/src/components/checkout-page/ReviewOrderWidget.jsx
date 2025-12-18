import { useEffect } from "react";
import { useCart } from "../../context/CartContext";
import OrderItem from "./OrderItem";
import {
  getSubtotal,
  getSalesTax,
  getTotal,
  getTaxRate,
} from "./ReviewOrderWidgetService";
import styles from "./ReviewOrderWidget.module.css";

/**
 * @name ReviewOrderWidget
 * @description Displays order items and subtotal
 * @return component
 */
const ReviewOrderWidget = ({ deliveryState }) => {
  const { cartItems, reloadCartFromServer } = useCart();

  // Ensure checkout always reflects the latest persisted cart state
  useEffect(() => {
    reloadCartFromServer();
  }, [reloadCartFromServer]);

  return (
    <>
      {cartItems.map((item) => {
        const price = item.price ?? 79.99; // fallback
        const title = item.name ?? `Product ${item.productId}`;
        const desc = item.description ?? "";

        return (
          <OrderItem
            key={item.id ?? item.productId}
            price={price}
            title={title}
            description={desc}
            quantity={item.quantity}
            image={item.image}
            className={styles.orderItem}
          />
        );
      })}

      <hr />

      <div className={styles.subtotal}>
        <div>
          <p>Subtotal</p>
        </div>
        <div className={styles.price}>
          <p>{getSubtotal(cartItems)}</p>
        </div>
      </div>

      <div className={styles.subtotal}>
        <div>
          <p>Sales Tax ({getTaxRate(deliveryState)}%)</p>
        </div>
        <div className={styles.price}>
          <p>{getSalesTax(cartItems, deliveryState)}</p>
        </div>
      </div>

      <hr />

      <div className={styles.total}>
        <div>
          <p>
            <strong>Total</strong>
          </p>
        </div>
        <div className={styles.price}>
          <p>
            <strong>{getTotal(cartItems, deliveryState)}</strong>
          </p>
        </div>
      </div>
    </>
  );
};

export default ReviewOrderWidget;
