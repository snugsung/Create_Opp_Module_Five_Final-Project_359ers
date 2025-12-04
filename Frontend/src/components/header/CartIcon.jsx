import { useNavigate } from 'react-router-dom';


/**
 * @name CartIcon
 * @description Shopping cart icon button with label
 * @return component
 */
const CartIcon = () => {
  const navigate = useNavigate();
  return (
    <div className="d-flex flex-column align-items-center headerIconWrapper">
      <button
        type="button"
        className="btn btn-link p-0 headerIconButton"
        aria-label="Shopping Cart"
        onClick={() => navigate("/cart")}
      >
        <i className="bi bi-cart3"></i>
      </button>
      <span className="headerIconLabel">Cart</span>
    </div>
  );
};

export default CartIcon;
