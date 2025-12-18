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
import Toast from "../elements/Toast";
import { useLoginModal } from "../login-modal/LoginModalContext";

const buildSubheader = (product) => {
  const category = product.category?.trim() || "";
  const type = product.type?.trim() || "";

  if (!category && !type) {
    return "";
  }

  if (!category) {
    return type;
  }

  if (!type) {
    return category;
  }

  const typeLower = type.toLowerCase();
  const categoryLower = category.toLowerCase();

  if (typeLower.includes(categoryLower)) {
    return type;
  }

  return `${category} ${type}`;
};

const ProductCard = ({ product, showPrice = true }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const isLoggedIn = !!sessionStorage.getItem("token");

  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const { showLogin } = useLoginModal();

  const triggerToast = (message) => {
    setToastMsg(message);
    setShowToast(true);
  };

  const handleFavorite = (event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }

    const wishlistPayload = {
      id: product.id,
      productId: product.id,
      title: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      quantity: 1
    };

    if (!isLoggedIn) {
      // If user is not logged in, show the login modal and
      // after successful login, add the item to the wishlist
      showLogin("Please log in to continue.", () => {
        const result = addToWishlist(wishlistPayload);

        if (result === "duplicate") {
          triggerToast("You already have this item in your wishlist!");
        } else if (result === "added") {
          triggerToast("Added to wishlist!");
        }
      });
      return;
    }

    const result = addToWishlist(wishlistPayload);

    if (result === "duplicate") {
      triggerToast("You already have this item in your wishlist!");
    } else if (result === "added") {
      triggerToast("Added to wishlist!");
    }
  };

  const getDepartmentLetter = (department) =>
    department?.charAt(0)?.toUpperCase() || "U";

  const departmentLetter = getDepartmentLetter(product.department);

  const onAdd = (event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }

    if (!isLoggedIn) {
      // If user is not logged in, show the login modal and
      // after successful login, add the item to the cart
      showLogin("Please log in to continue.", () => {
        addToCart(product.id, 1);
        triggerToast("Added to cart!");
      });
      return;
    }

    addToCart(product.id, 1);
    triggerToast("Added to cart!");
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

  const handleView = (event) => {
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
                    fontWeight: "bold"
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
              subheader={buildSubheader(product)}
            />
          </div>

          <div className="product-image-link" onClick={handleImageClick}>
            <CardMedia
              component="img"
              src={product.image || Constants.PLACEHOLDER_IMAGE}
              alt={product.category || product.name}
              className="product-card-img"
            />
          </div>

          <div className="clickable-content" onClick={handleContentClick}>
            <CardContent>
              <div className="product-card-content">
                <Typography
                  variant="body2"
                  color="textSecondary"
                  component="p"
                  className="product-description"
                >
                  {product.description}
                </Typography>

                {showPrice && (
                  <Typography variant="body2" component="p" className="product-price">
                    Price: ${product.price || 79.99}
                  </Typography>
                )}
              </div>
            </CardContent>
          </div>

          <CardActions className="new-products-footer" disableSpacing>
            <button className="view-button" onClick={handleView}>
              View
            </button>

            <IconButton
              aria-label="add to favorites"
              className="favorite-icon"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleFavorite(e);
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

        <Toast
          show={showToast}
          message={toastMsg}
          onClose={() => setShowToast(false)}
          variant="card-inline"
        />
      </div>

      {showModal && <ProductModal product={product} onClose={handleCloseModal} />}
    </>
  );
};

export default ProductCard;
