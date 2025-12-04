import { useState } from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import * as Constants from "../../utils/constants";
import { useCartDispatch } from "../checkout-page/CartContext";
import { Link } from "react-router-dom";
import ProductModal from "../product-modal/ProductModal";
import "./ProductCard.css";

/**
 * @name ProductCard
 * @description displays single product card component
 * @param {*} props product
 * @return component
 */
const ProductCard = ({ product, showPrice = true }) => {
  const dispatch = useCartDispatch();
  const [showModal, setShowModal] = useState(false);

  // Get department letter
  const getDepartmentLetter = (department) => {
    return department?.charAt(0)?.toUpperCase() || 'U';
  };

  const departmentLetter = getDepartmentLetter(product.department);

  const onAdd = (event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    dispatch({
      type: "add",
      product: {
        id: product.id,
        title: product.name,
        price: product.price || 79.99,
        description: product.description,
        quantity: 1,
      },
    });
  };

  const handleQuickView = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="new-products-card">
        <Card style={{ height: "100%", display: "flex", flexDirection: "column" }}>
          {/* Clickable header */}
          <Link 
            to={`/product/${product.id}`} 
            className="clickable-header"
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader
              avatar={
                <Avatar 
                  aria-label="departments"
                  data-department={departmentLetter}
                >
                  {departmentLetter}
                </Avatar>
              }
              action={
                <IconButton aria-label="settings">
                  <MoreVertIcon />
                </IconButton>
              }
              title={product.name}
              subheader={`${product.department} ${product.category} ${product.type}`}
            />
          </Link>

          {/* Clickable image */}
          <Link 
            to={`/product/${product.id}`} 
            className="product-image-link"
            onClick={(e) => e.stopPropagation()}
          >
            <CardMedia
              component="img"
              src={product.image || Constants.PLACEHOLDER_IMAGE}
              alt={product.category}
              className="product-card-img clickable"
            />
          </Link>

          {/* Clickable description/content */}
          <Link 
            to={`/product/${product.id}`} 
            className="clickable-content"
            onClick={(e) => e.stopPropagation()}
          >
            <CardContent>
              <Typography variant="body2" color="textSecondary" component="p">
                {product.description}
              </Typography>
              <br />
              {showPrice && (
                <Typography variant="body2" color="textSecondary" component="p">
                  Price: ${product.price || 79.99}
                </Typography>
              )}
            </CardContent>
          </Link>

          <CardActions className="new-products-footer" disableSpacing>
            {/* Quick View button for modal */}
            <button 
              className="quick-view-button" 
              onClick={handleQuickView}
            >
              Quick View
            </button>

            <IconButton 
              aria-label="add to favorites" 
              className="favorite-icon"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
            >
              <FavoriteIcon />
            </IconButton>
            <IconButton 
              aria-label="share" 
              className="share-icon"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
            >
              <ShareIcon />
            </IconButton>
            <IconButton
              aria-label="add to shopping cart"
              className="cart-icon"
              onClick={onAdd}
            >
              <AddShoppingCartIcon />
            </IconButton>
          </CardActions>
        </Card>
      </div>

      {/* Modal for quick view */}
      {showModal && (
        <ProductModal product={product} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default ProductCard;