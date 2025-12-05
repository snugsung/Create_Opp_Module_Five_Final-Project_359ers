import { useCart } from "../../context/CartContext";
import OrderItem from './OrderItem';
import { getSubtotal } from './ReviewOrderWidgetService';
import styles from './ReviewOrderWidget.module.css';

/**
 * @name ReviewOrderWidget
 * @description Displays order items and subtotal
 * @return component
 */
const ReviewOrderWidget = () => {
  const {
     cartItems
  } = useCart();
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
    </>
  );
};

export default ReviewOrderWidget;
