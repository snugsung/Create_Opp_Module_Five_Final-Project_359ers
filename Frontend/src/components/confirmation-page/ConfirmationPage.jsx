import { useNavigate } from 'react-router-dom';
import styles from './ConfirmationPage.module.css';

/**
 * @name ConfirmationPage
 * @description Displays order confirmation after successful purchase
 * @return component
 */
const ConfirmationPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.confirmationContainer}>
      <div className={styles.confirmationCard}>
        <div className={styles.iconContainer}>
          <span className={styles.checkIcon}>✓</span>
        </div>
        <h1 className={styles.title}>Order Confirmed!</h1>
        <p className={styles.message}>
          Thank you for your purchase. Your order has been successfully placed.
        </p>
        <p className={styles.subMessage}>
          You will receive a confirmation email shortly with your order details.
        </p>
        <div className={styles.actionButtons}>
          <button
            className={styles.primaryButton}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
