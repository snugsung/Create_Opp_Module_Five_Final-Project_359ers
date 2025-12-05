import { useNavigate } from 'react-router-dom';
import styles from './CartIcon.module.css';

/**
 * @name CartIcon
 * @description Shopping cart icon button with label
 * @return component
 */
const CartIcon = ({ cartCount }) => {
  const navigate = useNavigate();
  return (
     <div
      className="d-flex flex-column align-items-center headerIconWrapper"
      style={{ position: "relative" }}
    >
      <button
        type="button"
        className="btn btn-link p-0 headerIconButton"
        aria-label="Shopping Cart"
        onClick={() => navigate("/cart")}
        style={{ position: "relative" }}
      >
        <i className="bi bi-cart3"></i>

     {/* Badge (only if cartCount > 0) */}
        {cartCount > 0 && (
          <span
             className={styles.badge}
          >
            {cartCount}
          </span>
        )}
      </button>
      <span className="headerIconLabel">Cart</span>
    </div>
  );
};

export default CartIcon;
