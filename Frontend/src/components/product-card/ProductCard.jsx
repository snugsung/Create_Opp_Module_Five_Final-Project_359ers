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
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../wishlist/WishlistContext";
import { useNavigate } from "react-router-dom";
import ProductModal from "../product-modal/ProductModal";
import "./ProductCard.css";

const ProductCard = ({ product, showPrice = true }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const { addToWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleFavorite = () => {
    if (!sessionStorage.getItem("token")) {
      return;
    }
    addToWishlist({
      id: product.id,
      productId: product.id,
      title: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      quantity: 1,
    });
  };

  const getDepartmentLetter = (department) =>
    department?.charAt(0)?.toUpperCase() || "U";

  const departmentLetter = getDepartmentLetter(product.department);

  const onAdd = (event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    addToCart(product.id, 1);
  };

  const handleHeaderClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleImageClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleContentClick = () => {
    navigate(`/product/${product.id}`);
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

  const buildSubheader = () => {
    const department = product.department || "";
    const category = product.category || "";
    const type = product.type || "";

    const lowerCategory = category.toLowerCase();
    const lowerType = type.toLowerCase();

    const includeType =
      type &&
      !lowerType.includes(lowerCategory) &&
      !lowerCategory.includes(lowerType);

    return [department, category, includeType ? type : null]
      .filter(Boolean)
      .join(" ");
  };

  return (
    <>
      <div className="new-products-card">
        <Card
          style={{ height: "100%", display: "flex", flexDirection: "column" }}
        >
          <div className="clickable-header" onClick={handleHeaderClick}>
            <CardHeader
              avatar={
                <Avatar
                  aria-label="departments"
                  data-department={departmentLetter}
                  sx={{
                    width: 40,
                    height: 40,
                    fontSize: "1rem",
                    fontWeight: "bold",
                  }}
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
              subheader={buildSubheader()}
            />
          </div>

          <div className="product-image-link" onClick={handleImageClick}>
            <CardMedia
              component="img"
              src={product.image || Constants.PLACEHOLDER_IMAGE}
              alt={product.category}
              className="product-card-img"
            />
          </div>

          <div className="clickable-content" onClick={handleContentClick}>
            <CardContent className="product-card-content">
              <Typography
                variant="body2"
                component="p"
                className="product-description"
              >
                {product.description}
              </Typography>

              {showPrice && (
                <Typography
                  variant="body2"
                  component="p"
                  className="product-price"
                >
                  Price: ${product.price || 79.99}
                </Typography>
              )}
            </CardContent>
          </div>

          <CardActions className="new-products-footer" disableSpacing>
            <button className="quick-view-button" onClick={handleQuickView}>
              Quick View
            </button>

            <IconButton
              aria-label="add to favorites"
              className="favorite-icon"
              onClick={handleFavorite}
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

      {showModal && (
        <ProductModal product={product} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default ProductCard;
