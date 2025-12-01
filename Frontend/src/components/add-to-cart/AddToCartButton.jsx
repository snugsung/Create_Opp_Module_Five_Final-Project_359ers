import IconButton from "@mui/material/IconButton";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import styles from "./AddToCartButton.module.css";

const AddToCartButton = ({ onClick }) => {
  return (
    <IconButton aria-label="add to cart" className={styles.cartIcon} onClick={onClick}>
      <AddShoppingCartIcon />
    </IconButton>
  );
};

export default AddToCartButton;
