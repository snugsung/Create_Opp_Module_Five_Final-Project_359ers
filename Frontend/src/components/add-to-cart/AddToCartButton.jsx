import IconButton from "@mui/material/IconButton";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import styles from "./AddToCartButton.module.css";

/**
 * AddToCartButton Component
 *
 * Displays a shopping-cart icon button.
 * Triggers the provided onClick function when pressed.
 *
 * @component
 * @param {Object} props - Component props
 * @param {Function} props.onClick - Handler executed when user clicks the button
 * @returns {JSX.Element} IconButton element
 */

const AddToCartButton = ({ onClick }) => {
  return (
    <IconButton
      aria-label="add to cart"
      className={styles.cartIcon}
      onClick={onClick}
    >
      <AddShoppingCartIcon />
    </IconButton>
  );
};

export default AddToCartButton;
